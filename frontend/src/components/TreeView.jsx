function TreeNode({ name, nodeData }) {
  const childrenKeys = Object.keys(nodeData);
  const hasChildren = childrenKeys.length > 0;

  return (
    <div className="tree-node">
      <div className="tree-item">
        <span>{hasChildren ? '📂' : '📄'}</span>
        <span>{name}</span>
      </div>
      {hasChildren && (
        <div className="tree-children">
          {childrenKeys.map(key => (
            <TreeNode key={key} name={key} nodeData={nodeData[key]} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TreeView({ hierarchies }) {
  if (!hierarchies || Object.keys(hierarchies).length === 0) {
    return <div className="tree-container">No trees generated.</div>;
  }

  return (
    <div className="tree-container">
      {Object.entries(hierarchies).map(([root, data]) => (
        <div key={root} style={{ marginBottom: '1.5rem' }}>
          <div className="tree-root">
            {data.has_cycle ? '🔄 Cycle Detected: ' : '🌳 Root: '}
            {root}
          </div>
          {data.has_cycle ? (
            <div style={{ color: '#ef4444', paddingLeft: '1.5rem' }}>
              Cyclic component (tree rendering skipped)
            </div>
          ) : (
            <TreeNode name={root} nodeData={data.tree || {}} />
          )}
        </div>
      ))}
    </div>
  );
}
