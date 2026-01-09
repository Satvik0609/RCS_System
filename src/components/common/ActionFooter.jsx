import { useNavigate } from "react-router-dom";

export default function ActionFooter({ nextPath }) {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 left-64 right-0 bg-white border-t p-4">
      <div className="max-w-4xl mx-auto flex justify-between">
        <button className="text-gray-600 font-semibold">
          Cancel
        </button>

        <div className="flex gap-4">
          <button className="border px-6 py-2 rounded-lg font-semibold">
            Save Draft
          </button>
          <button
            onClick={() => navigate(nextPath)}
            className="bg-primary text-white px-8 py-2 rounded-lg font-bold"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
