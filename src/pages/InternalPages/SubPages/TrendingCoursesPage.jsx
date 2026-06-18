import React, { useEffect } from 'react';
import { useCourseContext } from '../../../context/CourseContext';
import { useNavigate } from 'react-router-dom';
import { ALL_COURSES } from '../../../components/Courses/Courses';
import { ArrowLeft, Flame, Zap, TrendingUp, ArrowUpRight, Sparkles } from 'lucide-react';
import { getCourseImage } from '../../../utils/courseUtils';
import { getCourseCollections } from '../../../utils/courseCollections';
import './TrendingCoursesPage.css';

// ✅ SVG Icons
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

const TrendingCourseSkeleton = () => (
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

const TrendingCoursesPage = () => {
  const navigate = useNavigate();
  const { publishedCourses, loadingCourses, coursesError } = useCourseContext();

  const combinedCourses = [...publishedCourses, ...ALL_COURSES];
  const { trendingCourses } = getCourseCollections(combinedCourses);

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
    <div className="trending-page">
      <button className="modern-back-btn course-page-back-btn" onClick={() => navigate("/")}>
        <ArrowLeft size={18} />
        <span>Back</span>
      </button>
      <div
        className="trending-hero"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=1920)' }}
      >
        <div className="trending-hero-content">
          <div className="course-page-kicker">Fast-Moving Skills</div>
          <h1>Trending Courses</h1>
          <p>Momentum-driven programs for learners who want current skills, sharper relevance, and a cleaner learning path.</p>
          <div className="course-page-insights trend">
            <div className="course-page-insight">
              <Flame size={16} />
              <span>Momentum-first recommendations</span>
            </div>
            <div className="course-page-insight">
              <TrendingUp size={16} />
              <span>{trendingCourses.length || 0} current picks</span>
            </div>
            <div className="course-page-insight">
              <Zap size={16} />
              <span>Separated from popular rankings</span>
            </div>
          </div>
        </div>
      </div>

      <div className="trending-section">
        <div className="course-page-spotlight trending-spotlight">
          <div className="course-page-spotlight-copy">
            <p className="course-page-spotlight-kicker trend">Fresh momentum</p>
            <h2>Programs learners are moving toward right now</h2>
            <p>
              This collection emphasizes movement and current relevance. It intentionally avoids repeating the
              popular shortlist and instead surfaces the next wave of strong-fit programs.
            </p>
          </div>
          <div className="course-page-spotlight-stats">
            <div className="spotlight-stat trend">
              <span className="spotlight-stat-value">{trendingCourses.length || 0}</span>
              <span className="spotlight-stat-label">Trending picks</span>
            </div>
            <div className="spotlight-stat trend">
              <span className="spotlight-stat-value">Fresh</span>
              <span className="spotlight-stat-label">Momentum-first ranking</span>
            </div>
            <div className="spotlight-stat trend">
              <span className="spotlight-stat-value">Clean</span>
              <span className="spotlight-stat-label">Separated from popular set</span>
            </div>
          </div>
        </div>
        <div className="course-page-heading">
          <div>
            <p className="course-page-eyebrow trend">Trending collection</p>
            <h2 className="trending-section-title">What learners are shifting toward now</h2>
          </div>
          <p className="course-page-summary">
            These recommendations now avoid duplicating the popular set and instead prioritize momentum, freshness signals, and strong ratings from the remaining catalog.
          </p>
        </div>
        <div className="trending-course-grid">
          {loadingCourses ? (
            Array.from({ length: 6 }).map((_, index) => (
              <TrendingCourseSkeleton key={`trending-skeleton-${index}`} />
            ))
          ) : coursesError ? (
            <div className="no-courses-msg">{coursesError}</div>
          ) : trendingCourses.length > 0 ? (
            trendingCourses.map((course, index) => (
              <div className="trending-course-card" key={course.id || course.courseId || index}>
                <div className="course-card-media-shell">
                  <img src={getCourseImage(course)} alt={course.title} className="trending-course-img" loading="lazy" decoding="async" />
                  <div className="course-card-media-overlay trend">
                    <span className="course-card-browse-pill trend"><Sparkles size={14} /> Trending now</span>
                    <span className="course-card-media-cta">Explore track <ArrowUpRight size={14} /></span>
                  </div>
                </div>
                <div className="trending-course-info">
                  <div className="course-card-topline">
                    <span className="trending-course-tag">{course.badge || course.category || "TRENDING"}</span>
                    <span className="course-rank-pill trend">Trending #{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.description || course.desc}</p>

                  <div className="trending-course-meta">
                    <span className="meta-item">
                      <ClockIcon /> {course.duration || course.hours}
                    </span>
                    <span className="meta-item">
                      <UsersIcon /> {course.students || '0'}
                    </span>
                    <button className="trending-enroll-btn" onClick={handleEnroll}>Enroll Now</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-courses-msg">No trending courses available at the moment.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrendingCoursesPage;
