import { useState, useEffect } from "react";

/* ─── Responsive hook ─────────────────────────────── */
function useWindowWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

/* ─── Data ────────────────────────────────────────── */
const courses = [
  {
    price: "Free",
    priceBg: "#f6ad55",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80",
    title: "Introduction to Rocket Science",
    rating: 4,
    students: 1200,
    lessons: 12,
  },
  {
    price: "$50.00",
    priceBg: "#4a5568",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80",
    title: "Food & Restaurant Business",
    rating: 5,
    students: 980,
    lessons: 18,
  },
  {
    price: "$24.99",
    priceBg: "#ed8936",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80",
    title: "Mobile App Development",
    rating: 4,
    students: 7658,
    lessons: 24,
  },
  {
    price: "$799.00",
    priceBg: "#4a5568",
    image: "https://images.unsplash.com/photo-1467545159547-1b93b24406ae?w=400&q=80",
    title: "German Language Mastery",
    rating: 5,
    students: 430,
    lessons: 36,
  },
];

const features = [
  {
    bg: "#48bb78",
    icon: (
      <svg width="42" height="42" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422A12.083 12.083 0 0121 13.5c0 2.485-4.03 4.5-9 4.5s-9-2.015-9-4.5a12.083 12.083 0 012.84-2.922L12 14z" />
      </svg>
    ),
    title: "TRENDING COURSES",
    desc: "Your chance to be a trending expert in IT industries and make a successful career after completion of our courses.",
  },
  {
    bg: "#ecc94b",
    icon: (
      <svg width="42" height="42" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: "BOOKS & LIBRARY",
    desc: "Take advantage of high quality reliable consultation via well-certified books, essays and other class materials.",
  },
  {
    bg: "#4299e1",
    icon: (
      <svg width="42" height="42" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "CERTIFIED TEACHERS",
    desc: "Get professional education and reliable consultation by our team of certified teachers and instructors.",
  },
  {
    bg: "#ed64a6",
    icon: (
      <svg width="42" height="42" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "CERTIFICATION",
    desc: "Upon successful completion receive a certificate proving your achievement for completing one of our rigorous classes.",
  },
];

/* ─── Star Rating ─────────────────────────────────── */
function StarRating({ count }) {
  return (
    <div style={{ display: "flex", gap: "2px", marginBottom: "12px" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} style={{ color: i <= count ? "#f6c90e" : "#cbd5e0", fontSize: "16px" }}>★</span>
      ))}
    </div>
  );
}

/* ─── Course Card ─────────────────────────────────── */
function CourseCard({ course }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: "1px solid #e2e8f0",
        borderRadius: "4px",
        overflow: "hidden",
        cursor: "pointer",
        background: "#fff",
        boxShadow: hovered ? "0 8px 30px rgba(0,0,0,0.13)" : "0 1px 4px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.25s",
      }}
    >
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img
          src={course.image}
          alt={course.title}
          style={{
            width: "100%",
            height: "180px",
            objectFit: "cover",
            display: "block",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.35s",
          }}
        />
        <span style={{
          position: "absolute", top: "12px", left: "12px",
          backgroundColor: course.priceBg, color: "#fff",
          fontSize: "11px", fontWeight: "700", padding: "3px 10px", borderRadius: "3px",
        }}>
          {course.price}
        </span>
      </div>
      <div style={{ padding: "16px" }}>
        <div style={{
          fontWeight: "700", fontSize: "14px", lineHeight: "1.45",
          marginBottom: "10px",
          color: hovered ? "#3b82f6" : "#2d3748",
          transition: "color 0.2s",
        }}>
          {course.title}
        </div>
        <StarRating count={course.rating} />
        <div style={{
          display: "flex", justifyContent: "space-between",
          fontSize: "12px", color: "#718096",
          borderTop: "1px solid #e2e8f0", paddingTop: "12px",
        }}>
          <span>👤 {course.students.toLocaleString()} Students</span>
          <span>📖 {course.lessons} Lessons</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Component ──────────────────────────────── */
export default function Home() {
  const width = useWindowWidth();
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;

  const [menuOpen, setMenuOpen] = useState(false);
  const [ctaHover, setCtaHover] = useState(false);
  const [viewAllHover, setViewAllHover] = useState(false);

  // Courses grid columns
  const courseCols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(4, 1fr)";

  // Features grid columns
  const featureCols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(4, 1fr)";

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", margin: 0, padding: 0, color: "#2d3748" }}>

      {/* ── Top Bar (hidden on mobile) ── */}
      {!isMobile && (
        <div style={{
          backgroundColor: "#4a5568", color: "#cbd5e0", fontSize: "12px",
          padding: "6px 24px", display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div style={{ display: "flex", gap: isTablet ? "12px" : "24px", flexWrap: "wrap" }}>
            <span>📞 +1 212-226-3126</span>
            {!isTablet && <span>📍 1010 Moon Ave, New York, NY US</span>}
            <span>🕐 Mon – Sat 8:00 – 18:00</span>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <select style={{ background: "transparent", color: "#cbd5e0", border: "none", fontSize: "12px", outline: "none", cursor: "pointer" }}>
              <option>English</option>
              <option>French</option>
            </select>
            <a href="#" style={{ color: "#cbd5e0", textDecoration: "none" }}>Login</a>
            <a href="#" style={{ color: "#cbd5e0", textDecoration: "none" }}>Register</a>
          </div>
        </div>
      )}

      {/* ── Navbar ── */}
      <nav style={{
        backgroundColor: "#2d3748", color: "#fff",
        padding: isMobile ? "14px 20px" : "16px 36px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "36px", height: "36px", border: "2px solid #fff",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "10px", fontWeight: "bold", lineHeight: "1.2", textAlign: "center",
          }}>
            M<br />S
          </div>
          <span style={{ fontSize: isMobile ? "15px" : "18px", letterSpacing: "3px", textTransform: "uppercase", fontWeight: "300" }}>
            <span style={{ fontWeight: "800" }}>Master</span>Study
          </span>
        </div>

        {/* Desktop Nav Links */}
        {isDesktop && (
          <div style={{ display: "flex", alignItems: "center", gap: "28px", fontSize: "13px", fontWeight: "600", letterSpacing: "1px" }}>
            {["HOME", "COURSES", "COURSE FORMATS", "PAGES", "DEMOS"].map((item) => (
              <a key={item} href="#" style={{
                color: item === "DEMOS" ? "#f6c90e" : "#fff",
                textDecoration: "none",
                borderBottom: item === "DEMOS" ? "2px solid #f6c90e" : "none",
                paddingBottom: item === "DEMOS" ? "2px" : "0",
              }}>
                {item}
              </a>
            ))}
            <button style={{ background: "transparent", border: "1.5px solid #fff", color: "#fff", padding: "7px 10px", cursor: "pointer", display: "flex", alignItems: "center" }}>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z" />
              </svg>
            </button>
          </div>
        )}

        {/* Mobile/Tablet Hamburger */}
        {!isDesktop && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "transparent", border: "1.5px solid #fff", color: "#fff", padding: "6px 9px", cursor: "pointer", display: "flex", alignItems: "center" }}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        )}
      </nav>

      {/* Mobile Dropdown Menu */}
      {!isDesktop && menuOpen && (
        <div style={{
          backgroundColor: "#1a202c", padding: "16px 24px",
          display: "flex", flexDirection: "column", gap: "14px",
          borderBottom: "2px solid #f6c90e",
        }}>
          {["HOME", "COURSES", "COURSE FORMATS", "PAGES", "DEMOS"].map((item) => (
            <a key={item} href="#" style={{
              color: item === "DEMOS" ? "#f6c90e" : "#fff",
              textDecoration: "none", fontSize: "14px", fontWeight: "600", letterSpacing: "1px",
            }}>
              {item}
            </a>
          ))}
          {isMobile && (
            <div style={{ display: "flex", gap: "16px", paddingTop: "8px", borderTop: "1px solid #4a5568" }}>
              <a href="#" style={{ color: "#cbd5e0", textDecoration: "none", fontSize: "13px" }}>Login</a>
              <a href="#" style={{ color: "#cbd5e0", textDecoration: "none", fontSize: "13px" }}>Register</a>
            </div>
          )}
        </div>
      )}

      {/* ── Hero ── */}
      <div style={{
        minHeight: isMobile ? "360px" : "500px",
        display: "flex",
        alignItems: "center",
        position: "relative",
        background: "linear-gradient(to right, rgba(0,0,0,0.70) 50%, rgba(0,0,0,0.15) 100%), url('/assets/students-hero.png') center/cover no-repeat",
      }}>
        {/* Left Arrow */}
        <button style={{
          position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)",
          background: "rgba(255,255,255,0.18)", border: "none", color: "#fff",
          width: "36px", height: "36px", fontSize: "26px", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10,
        }}>‹</button>

        {/* Hero Content */}
        <div style={{
          padding: isMobile ? "40px 24px" : isTablet ? "40px 48px" : "0 90px",
          maxWidth: isMobile ? "100%" : "640px",
          width: "100%",
        }}>
          <h1 style={{
            fontSize: isMobile ? "26px" : isTablet ? "34px" : "clamp(32px,4vw,50px)",
            fontWeight: "900", lineHeight: "1.15", margin: "0 0 16px 0",
          }}>
            <span style={{ color: "#f6c90e" }}>TAKE THE FIRST STEP</span>
            <br />
            <span style={{ color: "#fff" }}>TO KNOWLEDGE WITH US</span>
          </h1>
          <p style={{ color: "#cbd5e0", fontSize: "15px", margin: "0 0 28px 0" }}>
            Ready to get started?
          </p>
          <button
            onMouseEnter={() => setCtaHover(true)}
            onMouseLeave={() => setCtaHover(false)}
            style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              border: "2px solid #fff",
              background: ctaHover ? "#fff" : "transparent",
              color: ctaHover ? "#2d3748" : "#fff",
              padding: "11px 22px", fontSize: "12px", fontWeight: "700",
              letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer",
              transition: "background 0.2s, color 0.2s",
            }}
          >
            <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            PURCHASE THEME
          </button>
        </div>

        {/* Right Arrow */}
        <button style={{
          position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)",
          background: "rgba(255,255,255,0.18)", border: "none", color: "#fff",
          width: "36px", height: "36px", fontSize: "26px", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10,
        }}>›</button>
      </div>

      {/* ── Feature Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: featureCols }}>
        {features.map((f, i) => (
          <div key={i} style={{ backgroundColor: f.bg, padding: isMobile ? "28px 22px" : "36px 28px", color: "#fff" }}>
            <div style={{ marginBottom: "14px" }}>{f.icon}</div>
            <div style={{ fontWeight: "800", fontSize: "13px", letterSpacing: "1px", marginBottom: "10px" }}>
              {f.title}
            </div>
            <div style={{ fontSize: "13px", lineHeight: "1.7", color: "rgba(255,255,255,0.85)" }}>
              {f.desc}
            </div>
          </div>
        ))}
      </div>

      {/* ── Popular Courses ── */}
      <div style={{ padding: isMobile ? "40px 20px" : isTablet ? "50px 32px" : "70px 64px", backgroundColor: "#fff" }}>
        <div style={{ textAlign: "center", marginBottom: "44px" }}>
          <h2 style={{
            fontSize: isMobile ? "18px" : "22px",
            fontWeight: "800", letterSpacing: "4px",
            textTransform: "uppercase", color: "#2d3748", margin: "0 0 14px 0",
          }}>
            Popular Courses
          </h2>
          <div style={{ width: "44px", height: "3px", backgroundColor: "#f6c90e", margin: "0 auto" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: courseCols, gap: "24px" }}>
          {courses.map((course, i) => (
            <CourseCard key={i} course={course} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "44px" }}>
          <button
            onMouseEnter={() => setViewAllHover(true)}
            onMouseLeave={() => setViewAllHover(false)}
            style={{
              border: "2px solid #3b82f6",
              background: viewAllHover ? "#3b82f6" : "transparent",
              color: viewAllHover ? "#fff" : "#3b82f6",
              padding: "12px 38px", fontSize: "13px", fontWeight: "700",
              letterSpacing: "2px", textTransform: "uppercase",
              cursor: "pointer", transition: "background 0.2s, color 0.2s",
            }}
          >
            View All Courses
          </button>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer style={{
        backgroundColor: "#2d3748", color: "#718096",
        textAlign: "center", fontSize: "12px", padding: "20px",
      }}>
        © {new Date().getFullYear()} MasterStudy. All rights reserved.
      </footer>
    </div>
  );
}