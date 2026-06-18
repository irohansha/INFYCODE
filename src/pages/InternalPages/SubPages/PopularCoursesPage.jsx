import React, { useEffect } from 'react';
import { useCourseContext } from '../../../context/CourseContext';
import { useNavigate } from 'react-router-dom';
import { ALL_COURSES } from '../../../components/Courses/Courses';
import { ArrowLeft, Trophy, Users, Star, ArrowUpRight, Sparkles } from 'lucide-react';
import { getCourseImage } from '../../../utils/courseUtils';
import { getCourseCollections } from '../../../utils/courseCollections';
import './PopularCoursesPage.css';

// ✅ SVG Icons as components
const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 6v6l4 2"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M7 21v-2a4 4 0 0 1 3-3.87"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const PopularCourseSkeleton = () => (
  <div className="surface-skeleton-card" aria-hidden="true">
    <div className="surface-skeleton-media" />
    <div className="surface-skeleton-body">
      <div className="surface-skeleton-line short" />
      <div className="surface-skeleton-line title" />
      <div className="surface-skeleton-line" />
      <div className="surface-skeleton-line medium" />
    </div>
  </div>
);

const PopularCoursesPage = () => {
  const navigate = useNavigate();
  const { publishedCourses, loadingCourses, coursesError } = useCourseContext();

  const combinedCourses = [...publishedCourses, ...ALL_COURSES];
  const { popularCourses } = getCourseCollections(combinedCourses);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleEnroll = () => {
    const userStr = localStorage.getItem("loggedUser");
    let userObj = null;
    try {
      userObj = userStr ? JSON.parse(userStr) : null;
    } catch {
      console.error("Session data corrupted, redirecting to login.");
    }

    if (userObj && userObj.role === "Student") {
      navigate("/student-dashboard/courses");
    } else {
      console.log("Not logged in or corrupted session, navigating to login.");
      navigate("/login", { state: { redirect: "/student-dashboard/courses" } });
    }
  };

  return (
    <div className="popular-page">
      <button className="modern-back-btn course-page-back-btn" onClick={() => navigate("/")}>
        <ArrowLeft size={18} />
        <span>Back</span>
      </button>
      <div
        className="popular-hero"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920)' }}
      >
        <div className="popular-hero-content">
          <div className="course-page-kicker">Most Chosen Programs</div>
          <h1>Popular Courses</h1>
          <p>High-confidence learning paths shaped by learner demand, trainer quality, and strong outcomes across devices.</p>
          <div className="course-page-insights">
            <div className="course-page-insight">
              <Trophy size={16} />
              <span>Most enrolled learning tracks</span>
            </div>
            <div className="course-page-insight">
              <Users size={16} />
              <span>{popularCourses.length || 0} featured picks</span>
            </div>
            <div className="course-page-insight">
              <Star size={16} />
              <span>Built for conversion and clarity</span>
            </div>
          </div>
        </div>
      </div>

      <div className="popular-section">
        <div className="course-page-spotlight popular-spotlight">
          <div className="course-page-spotlight-copy">
            <p className="course-page-spotlight-kicker">Premium shortlist</p>
            <h2>Built for people who want the most trusted path first</h2>
            <p>
              Start with the highest-confidence programs in the catalog. This view leans toward proven demand,
              stronger learner adoption, and cleaner job-ready sequencing.
            </p>
          </div>
          <div className="course-page-spotlight-stats">
            <div className="spotlight-stat">
              <span className="spotlight-stat-value">{popularCourses.length || 0}</span>
              <span className="spotlight-stat-label">Popular picks</span>
            </div>
            <div className="spotlight-stat">
              <span className="spotlight-stat-value">Top</span>
              <span className="spotlight-stat-label">Enrollment-led ranking</span>
            </div>
            <div className="spotlight-stat">
              <span className="spotlight-stat-value">Smart</span>
              <span className="spotlight-stat-label">Fallback when badges are missing</span>
            </div>
          </div>
        </div>
        <div className="course-page-heading">
          <div>
            <p className="course-page-eyebrow">Popular collection</p>
            <h2 className="popular-section-title">Top programs learners keep choosing</h2>
          </div>
          <p className="course-page-summary">
            These cards prioritize stronger enrollment momentum first, then rating quality, so the page still feels useful even when backend badges are incomplete.
          </p>
        </div>
        <div className="popular-course-grid">
          {loadingCourses ? (
            Array.from({ length: 6 }).map((_, index) => (
              <PopularCourseSkeleton key={`popular-skeleton-${index}`} />
            ))
          ) : coursesError ? (
            <div className="no-courses-msg">{coursesError}</div>
          ) : popularCourses.length > 0 ? (
            popularCourses.map((course, index) => (
              <div className="popular-course-card" key={course.id || course.courseId || index}>
                <div className="course-card-media-shell">
                  <img src={getCourseImage(course)} alt={course.title} className="popular-course-img" loading="lazy" decoding="async" />
                  <div className="course-card-media-overlay">
                    <span className="course-card-browse-pill"><Sparkles size={14} /> Most chosen</span>
                    <span className="course-card-media-cta">View path <ArrowUpRight size={14} /></span>
                  </div>
                </div>
                <div className="popular-course-info">
                  <div className="course-card-topline">
                    <span className="popular-course-tag">{course.badge || course.category || "POPULAR"}</span>
                    <span className="course-rank-pill">Popular #{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.description || course.desc}</p>

                  <div className="popular-course-meta">
                    <span className="meta-item">
                      <ClockIcon /> {course.duration || course.hours}
                    </span>
                    <span className="meta-item">
                      <UsersIcon /> {course.students || '0'}
                    </span>
                    <button className="popular-enroll-btn" onClick={handleEnroll}>Enroll Now</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-courses-msg">No popular courses available at the moment.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PopularCoursesPage;
