"use client";
import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PanelRight } from "lucide-react";
import { useChapter } from "@/context/ChapterContext";

function RightSideBar({ course_capter }) {
  const { selChapterName, setSelChapterName } = useChapter();
  const [isOpen, setIsOpen] = useState(false);
  // console.log(selChapterName);
  // console.log(course_capter);

  useEffect(() => {
    if (!selChapterName && course_capter?.length > 0) {
      setSelChapterName(course_capter[0]?.courseData?.chapterName);
    }
  }, []);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" className="fixed right-4">
          <PanelRight />
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Chapters {course_capter?.length || 0}</SheetTitle>
        </SheetHeader>

        {/* Sidebar body content here */}

        <Accordion
          type="single"
          collapsible
          className="w-full px-4"
          defaultValue="item-1"
          value={
            selChapterName
              ? `item-${course_capter?.findIndex(
                  (chapter) =>
                    chapter?.courseData?.chapterName === selChapterName
                )}`
              : "item-1"
          }
        >
          {course_capter?.map((chapter, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger
                onClick={() => {
                  setIsOpen(false);
                  setSelChapterName(chapter?.courseData?.chapterName);
                }}
              >
                {chapter?.courseData?.chapterName}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                {chapter.courseData?.content?.map((content, idx) => (
                  <button
                    key={idx}
                    className="text-sm text-left text-gray-400 "
                  >
                    {idx} : {content?.topic}
                  </button>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SheetContent>
    </Sheet>
  );
}

export default RightSideBar;
