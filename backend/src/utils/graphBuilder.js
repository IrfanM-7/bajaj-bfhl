function buildGraph(validEdges) {
  const graph = new Map();
  const parentMap = new Map();
  const allNodes = new Set();
  const skippedEdges = [];

  for (let edge of validEdges) {
    const parts = edge.split('->');
    const from = parts[0];
    const to = parts[1];

    allNodes.add(from);
    allNodes.add(to);

    if (!graph.has(from)) graph.set(from, []);
    if (!graph.has(to)) graph.set(to, []);

    if (parentMap.has(to)) {
      skippedEdges.push(edge);
      continue;
    }

    parentMap.set(to, from);
    graph.get(from).push(to);
  }

  return { graph, parentMap, allNodes, skippedEdges };
}

function findRoots(allNodes, parentMap) {
  const roots = [];
  for (let node of allNodes) {
    if (!parentMap.has(node)) {
      roots.push(node);
    }
  }
  return roots.sort();
}

module.exports = { buildGraph, findRoots };
