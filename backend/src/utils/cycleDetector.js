function detectCycleInComponent(graph, startNode) {
  const visited = new Set();
  const recStack = new Set();
  let hasCycle = false;

  function dfs(node) {
    visited.add(node);
    recStack.add(node);

    const neighbors = graph.get(node) || [];
    for (let neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        dfs(neighbor);
        if (hasCycle) return;
      } else if (recStack.has(neighbor)) {
        hasCycle = true;
        return;
      }
    }

    recStack.delete(node);
  }

  dfs(startNode);
  return hasCycle;
}

function detectAllCycles(graph, allNodes) {
  const visited = new Set();
  const recStack = new Set();
  const cyclicRoots = [];

  function dfs(node) {
    visited.add(node);
    recStack.add(node);
    let foundCycle = false;

    const neighbors = graph.get(node) || [];
    for (let neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) foundCycle = true;
      } else if (recStack.has(neighbor)) {
        foundCycle = true;
      }
    }

    recStack.delete(node);
    return foundCycle;
  }

  for (let node of allNodes) {
    if (!visited.has(node)) {
      if (dfs(node)) {
        cyclicRoots.push(node);
      }
    }
  }

  return cyclicRoots;
}

module.exports = { detectCycleInComponent, detectAllCycles };
