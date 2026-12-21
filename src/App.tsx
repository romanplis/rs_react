import { Routes, Route, Navigate } from 'react-router';
import { Layout } from './components/Layout';
import { Characters } from './components/Characters';
import { About } from './components/About';
import { PageNotFound } from './components/PageNotFound';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="characters?page=1" />}></Route>
        <Route path="characters" element={<Characters />}></Route>
        <Route path="about" element={<About />}></Route>
        <Route path="*" element={<PageNotFound />}></Route>
      </Route>
    </Routes>
  );
}
