const normalizeCourseText = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const parseStudentsCount = (value) => {
  const numeric = Number.parseInt(String(value || "0").replace(/[^\d]/g, ""), 10);
  return Number.isNaN(numeric) ? 0 : numeric;
};

const dedupeCourses = (courses) => {
  const seen = new Set();

  return courses.filter((course) => {
    const key = course.courseId || course.id || normalizeCourseText(course.title);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const buildCourseHaystack = (course) =>
  [
    course.badge,
    course.category,
    course.title,
    course.description,
    course.desc,
  ]
    .map(normalizeCourseText)
    .join(" ");

const hasAnyKeyword = (text, keywords) => keywords.some((keyword) => text.includes(keyword));

const sortByPopularity = (courses) =>
  [...courses].sort((a, b) => {
    const studentDelta = parseStudentsCount(b.students) - parseStudentsCount(a.students);
    if (studentDelta !== 0) return studentDelta;
    return (Number(b.rating) || 0) - (Number(a.rating) || 0);
  });

const sortByMomentum = (courses) =>
  [...courses].sort((a, b) => {
    const ratingDelta = (Number(b.rating) || 0) - (Number(a.rating) || 0);
    if (ratingDelta !== 0) return ratingDelta;
    return parseStudentsCount(b.students) - parseStudentsCount(a.students);
  });

export const getCourseCollections = (courses) => {
  const uniqueCourses = dedupeCourses(courses);
  const targetCount = Math.min(6, Math.max(3, Math.ceil(uniqueCourses.length / 2)));

  const explicitPopular = uniqueCourses.filter((course) =>
    hasAnyKeyword(buildCourseHaystack(course), ["popular", "best seller", "bestseller", "top rated"])
  );

  const popularCourses = explicitPopular.length > 0
    ? explicitPopular.slice(0, targetCount)
    : sortByPopularity(uniqueCourses).slice(0, targetCount);

  const popularIds = new Set(popularCourses.map((course) => course.courseId || course.id || normalizeCourseText(course.title)));

  const explicitTrending = uniqueCourses.filter((course) => {
    const id = course.courseId || course.id || normalizeCourseText(course.title);
    if (popularIds.has(id)) return false;
    return hasAnyKeyword(buildCourseHaystack(course), ["trending", "hot", "new", "latest"]);
  });

  const remainingCourses = uniqueCourses.filter((course) => {
    const id = course.courseId || course.id || normalizeCourseText(course.title);
    return !popularIds.has(id);
  });

  const trendingCourses = explicitTrending.length > 0
    ? explicitTrending.slice(0, targetCount)
    : sortByMomentum(remainingCourses).slice(0, targetCount);

  return {
    popularCourses,
    trendingCourses,
  };
};
