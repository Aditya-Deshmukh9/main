"use client";
import React, { use, useCallback, useEffect, useState } from "react";
import RightSideBar from "./_components/rightsidebar";
import CourseContent from "./_components/course-content";
import axios from "axios";
import { Loader2 } from "lucide-react";

function MyLearinigPage({ params }) {
  const { courseId } = use(params);
  const [Loading, setLoading] = useState(false);
  const [courseContent, setCourseContent] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:3000/api/course/course?courseId=${courseId}`
      );

      console.log(res.data);
      setCourseContent(res?.data?.data?.course_content?.CourseContent);
      //   setChapterData(res?.data?.data?.coursejson?.course?.chapters);
    } catch (error) {
      console.error("Failed to fetch course data", error);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (Loading) {
    return (
      <div className="h-screen w-full flex justify-center items-center">
        <Loader2 className="animate-spin size-8" />
      </div>
    );
  }

  return (
    <section className="px-6">
      <RightSideBar course_capter={courseContent} />
      <CourseContent courseContent={courseContent} />
    </section>
  );
}

export default MyLearinigPage;
