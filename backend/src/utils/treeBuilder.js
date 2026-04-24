function buildTree(root, graph) {
  const visited = new Set();

  function recurse(node) {
    visited.add(node);
    const children = {};
    const neighbors = graph.get(node) || [];
    for (let child of neighbors) {
      if (!visited.has(child)) {
        children[child] = recurse(child);
      }
    }
    return children;
  }

  return recurse(root);
}

function calculateDepth(treeObj) {
  if (!treeObj || Object.keys(treeObj).length === 0) return 0;
  let maxChild = 0;
  for (let key in treeObj) {
    maxChild = Math.max(maxChild, calculateDepth(treeObj[key]));
  }
  return 1 + maxChild;
}

function countNodes(treeObj) {
  let count = 0;
  for (let key in treeObj) {
    count += 1 + countNodes(treeObj[key]);
  }
  return count;
}

module.exports = { buildTree, calculateDepth, countNodes };
