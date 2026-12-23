import { useCallback, useEffect, useState } from "react";
import type { Course } from "@/data/courses";

const STORAGE_KEY = "breepsofbiz-student-course-tracker-v1";
const TRACKER_EVENT = "breepsofbiz-course-tracker-change";

export type CourseProgressMap = Record<string, string[]>;

function readStorage(): CourseProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const clean: CourseProgressMap = {};
    for (const [slug, ids] of Object.entries(parsed)) {
      if (Array.isArray(ids)) {
        clean[slug] = ids.filter((id): id is string => typeof id === "string");
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function writeStorage(next: CourseProgressMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(TRACKER_EVENT));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

export function getCheckpointIdsForCourse(moduleCount: number, projectCount = 0): string[] {
  const ids: string[] = [];
  for (let i = 0; i < moduleCount; i++) {
    ids.push(`mod-${i}`);
  }
  for (let i = 0; i < projectCount; i++) {
    ids.push(`proj-${i}`);
  }
  return ids;
}

export function calculateCourseProgress(
  completedIds: string[],
  totalCheckpoints: number,
): { completedCount: number; percent: number; status: "Not Started" | "In Progress" | "Certificate Ready" } {
  if (totalCheckpoints <= 0) {
    return { completedCount: 0, percent: 0, status: "Not Started" };
  }
  const uniqueCount = Math.min(new Set(completedIds).size, totalCheckpoints);
  const percent = Math.round((uniqueCount / totalCheckpoints) * 100);
  const status =
    percent >= 100
      ? "Certificate Ready"
      : uniqueCount > 0
        ? "In Progress"
        : "Not Started";
  return { completedCount: uniqueCount, percent, status };
}

/**
 * Subscribe to the complete student tracker map cleanly after client mount.
 */
export function useAllCourseTracker() {
  const [progressMap, setProgressMap] = useState<CourseProgressMap>({});

  useEffect(() => {
    const sync = () => setProgressMap(readStorage());
    sync();
    window.addEventListener(TRACKER_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(TRACKER_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleCheckpoint = useCallback((slug: string, checkpointId: string) => {
    const current = readStorage();
    const list = new Set(current[slug] ?? []);
    if (list.has(checkpointId)) {
      list.delete(checkpointId);
    } else {
      list.add(checkpointId);
    }
    const nextMap: CourseProgressMap = {
      ...current,
      [slug]: Array.from(list),
    };
    if (nextMap[slug]!.length === 0) {
      delete nextMap[slug];
    }
    writeStorage(nextMap);
    setProgressMap(nextMap);
  }, []);

  const setCourseCheckpoints = useCallback((slug: string, ids: string[]) => {
    const current = readStorage();
    const nextMap: CourseProgressMap = { ...current };
    if (ids.length === 0) {
      delete nextMap[slug];
    } else {
      nextMap[slug] = Array.from(new Set(ids));
    }
    writeStorage(nextMap);
    setProgressMap(nextMap);
  }, []);

  const resetAllCourses = useCallback(() => {
    writeStorage({});
    setProgressMap({});
  }, []);

  const getSummary = useCallback(
    (courseList: Course[]) => {
      let startedCourses = 0;
      let completedCourses = 0;
      let totalCompletedItems = 0;
      let totalAvailableItems = 0;

      for (const course of courseList) {
        const doneCount = new Set(progressMap[course.slug] ?? []).size;
        const modCount = course.modules.length;
        totalAvailableItems += modCount;
        totalCompletedItems += Math.min(doneCount, modCount);
        if (doneCount > 0) startedCourses += 1;
        if (doneCount >= modCount && modCount > 0) completedCourses += 1;
      }

      return {
        startedCourses,
        completedCourses,
        totalCompletedItems,
        totalAvailableItems,
      };
    },
    [progressMap],
  );

  return {
    progressMap,
    toggleCheckpoint,
    setCourseCheckpoints,
    resetAllCourses,
    getSummary,
  };
}
