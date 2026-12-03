import { courses } from "@/content";
import VideoLibrary, { type LibCourse } from "@/components/VideoLibrary";

export const metadata = { title: "Video Library — StudyHub" };

export default function VideosPage() {
  // Only the video data goes to the browser, not the courses' questions.
  const lib: LibCourse[] = courses
    .filter((c) => c.units.some((u) => u.lessons.some((l) => l.videos.length)))
    .map((c) => ({
      id: c.id,
      short: c.short,
      accent: c.accent,
      units: c.units
        .filter((u) => u.lessons.length)
        .map((u) => ({
          id: u.id,
          number: u.number,
          title: u.title,
          review: u.reviewVideos ?? [],
          lessons: u.lessons.map((l) => ({
            code: l.code,
            title: l.title,
            about: l.summary,
            href: `/courses/${c.id}/${u.id}/${l.id}`,
            videos: l.videos,
          })),
        })),
    }));

  return (
    <div>
      <h1 className="font-display text-4xl tracking-tight">Video Library</h1>
      <p className="text-muted mt-2 max-w-2xl">
        Pick a course, then search or open a unit. Videos are grouped by lesson.
        Every video was checked to exist and to match its lesson.
      </p>
      <VideoLibrary courses={lib} />
    </div>
  );
}
