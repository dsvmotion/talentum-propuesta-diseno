import { lazy, Suspense, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SiteHeader } from "@/components/frames/SiteHeader";
import { SiteFooter } from "@/components/frames/SiteFooter";

const Home = lazy(() => import("@/pages/Home"));
const Programas = lazy(() => import("@/pages/Programas"));
const Casos = lazy(() => import("@/pages/Casos"));
const Metodo = lazy(() => import("@/pages/Metodo"));
const Equipo = lazy(() => import("@/pages/Equipo"));

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();
  const reduce = useReducedMotion();

  return (
    <>
      <SiteHeader />
      <ScrollToHash />
      <main id="contenido">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            className="page-enter"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
          >
            <Suspense fallback={null}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/programas" element={<Programas />} />
                <Route path="/casos" element={<Casos />} />
                <Route path="/metodo" element={<Metodo />} />
                <Route path="/equipo" element={<Equipo />} />
                <Route path="/index.html" element={<Navigate to="/" replace />} />
                <Route path="/programas.html" element={<Navigate to="/programas" replace />} />
                <Route path="/casos.html" element={<Navigate to="/casos" replace />} />
                <Route path="/metodo.html" element={<Navigate to="/metodo" replace />} />
                <Route path="/equipo.html" element={<Navigate to="/equipo" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <SiteFooter />
    </>
  );
}
