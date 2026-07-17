interface ReceiptFormProps {
  receiptDate: string;
  receiver: string;
  freezer: string;
  rack: string;

  setReceiptDate: (value: string) => void;
  setReceiver: (value: string) => void;
  setFreezer: (value: string) => void;
  setRack: (value: string) => void;

  sessionStarted: boolean;
  setSessionStarted: (value: boolean) => void;
}

export default function ReceiptForm({
  receiptDate,
  receiver,
  freezer,
  rack,
  setReceiptDate,
  setReceiver,
  setFreezer,
  setRack,
  sessionStarted,
  setSessionStarted,
}: ReceiptFormProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">
        Sample Collection
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <div>
          <label className="font-medium">Receipt Date & Time</label>
          <input
            type="datetime-local"
            value={receiptDate}
            disabled={sessionStarted}
            onChange={(e) => setReceiptDate(e.target.value)}
            className="border rounded-lg w-full p-2 mt-1"
          />
        </div>

        <div>
          <label className="font-medium">Receiver</label>
          <select
            value={receiver}
            disabled={sessionStarted}
            onChange={(e) => setReceiver(e.target.value)}
            className="border rounded-lg w-full p-2 mt-1"
          >
            <option>Vimal</option>
            <option>Dhasthagir</option>
            <option>Jayanthi</option>
            </select>
        </div>

        <div>
          <label className="font-medium">Freezer</label>
          <select
            value={freezer}
            disabled={sessionStarted}
            onChange={(e) => setFreezer(e.target.value)}
            className="border rounded-lg w-full p-2 mt-1"
          >
            <option>Freezer No:28 (-70°C)</option>
            <option>Freezer No:29 (-70°C)</option>
            <option>Freezer No:30 (-70°C)</option>
          </select>
        </div>

        <div>
          <label className="font-medium">Rack</label>
          <select
            value={rack}
            disabled={sessionStarted}
            onChange={(e) => setRack(e.target.value)}
            className="border rounded-lg w-full p-2 mt-1"
          >
            <option>Rack01</option>
            <option>Rack02</option>
            <option>Rack03</option>
          </select>
        </div>

      </div>

      <div className="mt-6">
        {!sessionStarted ? (
          <button
            onClick={() => setSessionStarted(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
          >
            Start Session
          </button>
        ) : (
          <button
            onClick={() => setSessionStarted(false)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg"
          >
            Change Session
          </button>
        )}
      </div>
    </div>
  );
}