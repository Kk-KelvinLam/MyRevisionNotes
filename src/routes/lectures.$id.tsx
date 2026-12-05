import { createFileRoute, Link } from "@tanstack/react-router";
import { LectureView } from "@/components/lecture-view";
import { Shell } from "@/components/shell";
import { getLecture } from "@/content/course";

export const Route = createFileRoute("/lectures/$id")({ component: LecturePage });

function LecturePage() {
  const { id } = Route.useParams();
  const lecture = getLecture(id);

  if (!lecture) {
    return (
      <Shell>
        <h1 lang="en" className="font-display text-[clamp(1.85rem,1.2rem+2vw,2.5rem)] leading-[1.1]">No such lecture</h1>
        <p className="mt-3 text-muted">This course has lectures 1 to 11.</p>
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent">
          Back to the map
        </Link>
      </Shell>
    );
  }

  return (
    <Shell>
      <LectureView lecture={lecture} />
    </Shell>
  );
}
