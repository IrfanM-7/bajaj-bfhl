function isValidEdgeFormat(entry) {
  if (typeof entry !== 'string') return false;
  const trimmed = entry.trim();
  return /^[A-Z]->[A-Z]$/.test(trimmed);
}

function validateInput(data) {
  const validEdges = [];
  const invalidEntries = [];
  const duplicateEdges = [];

  if (!Array.isArray(data)) {
    return { validEdges: [], invalidEntries: [], duplicateEdges: [] };
  }

  const seen = new Set();

  for (let entry of data) {
    if (typeof entry !== 'string') {
      invalidEntries.push(String(entry));
      continue;
    }

    const trimmed = entry.trim();

    if (!isValidEdgeFormat(trimmed)) {
      invalidEntries.push(trimmed || String(entry));
      continue;
    }

    const from = trimmed[0];
    const to = trimmed[3];

    if (from === to) {
      invalidEntries.push(trimmed);
      continue;
    }

    if (seen.has(trimmed)) {
      duplicateEdges.push(trimmed);
    } else {
      seen.add(trimmed);
      validEdges.push(trimmed);
    }
  }

  return { validEdges, invalidEntries, duplicateEdges };
}

module.exports = { isValidEdgeFormat, validateInput };
