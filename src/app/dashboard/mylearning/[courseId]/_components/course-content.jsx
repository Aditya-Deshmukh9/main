import React, { useState } from "react";
import DOMPurify from "dompurify";
import YouTube from "react-youtube";
import { useChapter } from "@/context/ChapterContext";
import { CheckCircle } from "lucide-react";
import MarkChapterDone from "./mark-chapter-done";

function CourseContent({ courseContent }) {
  const { selChapterName } = useChapter();

  const filteredChapters = courseContent?.filter((e, i) => {
    return e?.courseData?.chapterName === selChapterName;
  });
  // console.log(filteredChapters);
  console.log(courseContent);

  return (
    <main className="px-4 sm:px-8 py-6">
      {filteredChapters?.map((chapter, index) => (
        <div key={index} className="mb-10 w-full">
          {/* Chapter Title */}

          <MarkChapterDone
            selChapterName={selChapterName}
            chapterIndex={index + 1}
          />
          <h2 className="text-2xl inline-block pl-2 font-bold text-blue-600 mb-4 border-b border-gray-200  pb-1">
            {index + 1}. {chapter?.courseData?.chapterName}
          </h2>

          {/* YouTube Videos Section */}
          {chapter?.youtubeVideo?.length > 0 && (
            <div className="mt-10">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                📺 Watch More on YouTube
              </h3>

              {/* Scrollable container with overflow hidden wrapper */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-4">
                {chapter.youtubeVideo.slice(0, 2).map((video, videoidx) => (
                  <div
                    key={videoidx}
                    className="min-w-[320px] sm:min-w-[400px] bg-white rounded-lg overflow-hidden shadow-md border border-gray-200"
                  >
                    <div className="w-full aspect-video">
                      <YouTube
                        videoId={video?.videoId}
                        className="w-full h-full"
                        opts={{
                          width: "100%",
                          height: "100%",
                          playerVars: {
                            modestbranding: 1,
                            rel: 0,
                          },
                        }}
                        loading="lazy"
                      />
                    </div>
                    <div className="px-4 py-2 bg-gray-50">
                      <p className="text-sm font-medium text-gray-800">
                        {video.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HTML Chapter Content */}
          <div className="w-full space-y-6">
            {chapter?.courseData?.content?.map((content, contenIndex) => (
              <div
                key={contenIndex}
                className="max-w-7xl  bg-white rounded-md shadow-sm leading-relaxed text-gray-800 space-y-5 text-base"
              >
                <div
                  className="js-chapter-content"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(content?.html),
                  }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}

export default CourseContent;
