"use client";
import { createContext, useContext, useState } from "react";

const ChapterContext = createContext();
export const useChapter = () => useContext(ChapterContext);

export const ChapterProvider = ({ children }) => {
  const [selChapterName, setSelChapterName] = useState("");
  return (
    <ChapterContext.Provider value={{ selChapterName, setSelChapterName }}>
      {children}
    </ChapterContext.Provider>
  );
};
