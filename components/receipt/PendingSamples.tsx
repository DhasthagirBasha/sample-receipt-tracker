interface PendingSample {
  barcode: string;
  remarks: string;
}

interface PendingSamplesProps {
  samples: PendingSample[];
  onDelete: (index: number) => void;
  onClear: () => void;
  onSaveAll: () => void;
}

export default function PendingSamples({
  samples,
  onDelete,
  onClear,
  onSaveAll,
}: PendingSamplesProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          Pending Samples
        </h2>

        <span className="text-blue-600 font-semibold">
          Total : {samples.length}
        </span>
      </div>

      {samples.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          No samples added.
        </div>
      ) : (
        <>
          <table className="w-full border-collapse">

            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-2 text-left">#</th>
                <th className="p-2 text-left">Barcode</th>
                <th className="p-2 text-left">Remarks</th>
                <th className="p-2 text-center">Action</th>
              </tr>
            </thead>

            <tbody>

              {samples.map((sample, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-2">
                    {index + 1}
                  </td>

                  <td className="p-2 font-mono">
                    {sample.barcode}
                  </td>

                  <td className="p-2">
                    {sample.remarks || "-"}
                  </td>

                  <td className="p-2 text-center">
                    <button
                      onClick={() => onDelete(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

          <div className="flex gap-3 mt-6">

            <button
              onClick={onSaveAll}
              className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
            >
              Save All Samples
            </button>

            <button
              onClick={onClear}
              className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-lg"
            >
              Clear List
            </button>

          </div>

        </>
      )}

    </div>
  );
}