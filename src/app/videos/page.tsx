import { courses } from "@/content";
import VideoCard from "@/components/VideoCard";

export const metadata = { title: "Video Library — StudyHub" };

export default function VideosPage() {
  const groups = courses.flatMap((c) =>
    c.units
      .filter((u) => u.lessons.length)
      .map((u) => ({
        course: c,
        unit: u,
        items: [
          ...(u.reviewVideos ?? []).map((v) => ({
            v,
            context: "Full-unit review",
          })),
          ...u.lessons.flatMap((l) =>
            l.videos.map((v) => ({ v, context: `${l.code} ${l.title}` })),
          ),
        ],
      })),
  );

  return (
    <div>
      <h1 className="font-display text-4xl tracking-tight">Video Library</h1>
      <p className="text-muted mt-2 max-w-2xl">
        Hand-picked explanations, organized by unit and lesson. Every video was
        checked to exist and to match its lesson.
      </p>

      {groups.map(({ course, unit, items }) => (
        <section key={`${course.id}/${unit.id}`} className="mt-10">
          <h2 className="font-display text-2xl">
            <span style={{ color: course.accent }}>{course.short}</span> · Unit{" "}
            {unit.number}: {unit.title}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map(({ v, context }) => (
              <VideoCard key={v.youtubeId} v={v} context={context} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
