import { useEffect, useState } from "react";
import { getAssetPath } from "../assets/AssetRegistry";

interface AssetImageProps {
  assetId: string;
  alt: string;
  className?: string;
}

export function AssetImage({
  assetId,
  alt,
  className = ""
}: AssetImageProps) {
  const [loadFailed, setLoadFailed] = useState(false);
  const path = getAssetPath(assetId);

  useEffect(() => {
    setLoadFailed(false);
  }, [assetId, path]);

  if (!path || loadFailed) {
    return (
      <div className={`asset-placeholder ${className}`} data-missing-asset={assetId}>
        MISSING
        <br />
        {assetId}
      </div>
    );
  }

  return (
    <img
      className={`asset-image ${className}`}
      src={path}
      alt={alt}
      draggable={false}
      onError={() => setLoadFailed(true)}
    />
  );
}
