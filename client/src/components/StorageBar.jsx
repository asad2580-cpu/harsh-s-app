const StorageBar = ({ storage }) => {
  const usedPercent = ((storage.usedMb / storage.totalMb) * 100).toFixed(1);
  const isNearLimit = usedPercent > 80;

  return (
    <div className="storage-bar-wrapper">
      <div className="storage-bar-header">
        <span>Storage</span>
        <span>{storage.usedMb} MB / {storage.totalMb} MB used</span>
      </div>

      <div className="storage-bar-track">
        <div
          className="storage-bar-fill"
          style={{
            width: `${usedPercent}%`,
            backgroundColor: isNearLimit ? '#e74c3c' : '#2ecc71'
          }}
        />
      </div>

      <div className="storage-bar-footer">
        <span>{storage.postCount} / {storage.maxPosts} posts used</span>
        <span>{storage.freeMb} MB free</span>
      </div>
    </div>
  );
};

export default StorageBar;