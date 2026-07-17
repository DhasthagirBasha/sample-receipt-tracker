interface StorageCardProps {
  currentBag: string;
  bagCount: number;
  totalSamples: number;
}

export default function StorageCard({
  currentBag,
  bagCount,
  totalSamples,
}: StorageCardProps) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
      <h2 className="text-xl font-bold text-blue-700 mb-4">
        Current Storage Session
      </h2>

      <div className="grid grid-cols-3 gap-6">
        <div>
          <p className="text-sm text-gray-500">Current Bag</p>
          <p className="text-2xl font-bold">{currentBag}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Bag Count</p>
          <p className="text-2xl font-bold">{bagCount} / 50</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Total Samples</p>
          <p className="text-2xl font-bold">{totalSamples}</p>
        </div>
      </div>
    </div>
  );
}