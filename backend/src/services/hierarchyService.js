const { validateInput } = require('../utils/validators');
const { buildGraph, findRoots } = require('../utils/graphBuilder');
const { detectCycleInComponent } = require('../utils/cycleDetector');
const { buildTree, calculateDepth, countNodes } = require('../utils/treeBuilder');
const { USER_INFO } = require('../utils/constants');

function processHierarchy(data) {
  const { validEdges, invalidEntries, duplicateEdges } = validateInput(data);
  const { graph, parentMap, allNodes, skippedEdges } = buildGraph(validEdges);

  const allDuplicates = duplicateEdges.concat(skippedEdges);

  const roots = findRoots(allNodes, parentMap);

  const effectiveRoots = roots.length > 0
    ? roots
    : (allNodes.size > 0 ? [Array.from(allNodes).sort()[0]] : []);

  const hierarchies = {};
  let totalTrees = 0;
  let totalCycles = 0;
  let largestTreeRoot = null;
  let largestTreeSize = 0;

  for (let root of effectiveRoots) {
    const hasCycle = detectCycleInComponent(graph, root);

    if (hasCycle) {
      totalCycles++;
      hierarchies[root] = { tree: {}, has_cycle: true };
    } else {
      const tree = buildTree(root, graph);
      const depth = calculateDepth(tree) + 1;
      const size = 1 + countNodes(tree);
      hierarchies[root] = { tree, depth };
      totalTrees++;

      if (size > largestTreeSize || (size === largestTreeSize && (largestTreeRoot === null || root < largestTreeRoot))) {
        largestTreeSize = size;
        largestTreeRoot = root;
      }
    }
  }

  return {
    user_id: USER_INFO.user_id,
    email_id: USER_INFO.email_id,
    college_roll_number: USER_INFO.college_roll_number,
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: allDuplicates,
    summary: {
      total_trees: totalTrees,
      total_cycles: totalCycles,
      largest_tree_root: largestTreeRoot
    }
  };
}

module.exports = { processHierarchy };
