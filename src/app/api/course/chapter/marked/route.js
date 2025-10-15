import Course from "@/models/courseModel";

export async function PUT(request) {
  try {
    const { courseId, chapterId } = await request.json();

    const mark_as_completed = Course.findByIdAndUpdate(courseId, {
      $addToSet: { mark_as_completed: chapterId },
    });

    return NextResponse.json(
      { message: "Successfully complete chapter", data: mark_as_completed },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/course/chapter/mark error:", error);
    return NextResponse.json(
      { message: "Server Error", error: error.message },
      { status: 500 }
    );
  }
}
