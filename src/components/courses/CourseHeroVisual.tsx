import type { Course } from "@/data/courses";

const COURSE_IMAGES: Record<string, string> = {
  "web-development": "/images/courses/web-development.jpg",
  "artificial-intelligence": "/images/courses/artificial-intelligence.jpg",
  "digital-marketing": "/images/courses/digital-marketing.jpg",
  "web-designing": "/images/courses/web-designing.jpg",
  "machine-learning": "/images/courses/machine-learning.jpg",
  "data-analytics": "/images/courses/data-analytics.jpg",
  "mobile-app-development": "/images/courses/mobile-app-development.jpg",
  "php-development": "/images/courses/php-development.jpg",
  "graphic-designing": "/images/courses/graphic-designing.jpg",
  "cloud-computing": "/images/courses/cloud-computing.jpg",
  devops: "/images/courses/devops.jpg",
};

/**
 * Renders the course-matched dark digital illustration anchored at bottom-right
 * directly on the dark banner canvas with seamless alpha & blend-mode feathering.
 */
export function CourseHeroVisual({ course }: { course: Course }) {
  const imageSrc =
    COURSE_IMAGES[course.slug] ?? "/images/courses/web-development.jpg";

  return (
    <div
      data-testid="course-hero-artwork"
      className="pointer-events-none absolute bottom-0 right-0 z-[1] h-[230px] w-[96%] max-w-[420px] select-none sm:h-[270px] sm:w-[80%] sm:max-w-[520px] md:h-[330px] md:w-[62%] md:max-w-[660px] lg:h-[390px] lg:w-[54%] lg:max-w-[740px] xl:h-[440px] xl:w-[48%] xl:max-w-[820px]"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 32%, #000 72%), linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 36%, #000 76%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 32%, #000 72%), linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 36%, #000 76%)",
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    >
      <img
        src={imageSrc}
        alt={`${course.title} course digital artwork`}
        className="h-full w-full object-cover object-right-bottom opacity-80 mix-blend-screen contrast-[1.18] brightness-[0.9] sm:opacity-85 lg:opacity-95"
      />
    </div>
  );
}
