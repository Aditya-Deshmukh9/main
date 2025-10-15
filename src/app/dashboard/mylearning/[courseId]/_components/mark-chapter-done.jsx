import { apiClient } from "@/utils/apiClient";
import axios from "axios";
import { CheckCircle } from "lucide-react";
import React, { useState } from "react";

function MarkChapterDone({ selChapterName, chapterIndex }) {
  const [isCompleted, setIsCompleted] = useState(false);
  console.log(selChapterName, chapterIndex);

async function updateData() {
    await apiClient.put(`/course/chapter/marked`, { chapterIndex });
}

  return (
    <button
      className={`bg-gradient-to-r  ${
        isCompleted
          ? "from-green-50 to-green-100 border-green-300"
          : "from-gray-50 to-gray-100 border-gray-300"
      } p-2 rounded-xl border-2 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer`}
      onClick={() => setIsCompleted(!isCompleted)}
    >
      {isCompleted ? (
        <CheckCircle className="h-4 w-4" />
      ) : (
        <CheckCircle className="h-4 w-4" />
      )}
    </button>
  );
}

export default MarkChapterDone;
