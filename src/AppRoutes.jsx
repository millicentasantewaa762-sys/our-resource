import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { NotFound, PublicLayout } from './components/common.jsx'
import { ProtectedRoute, AgencyLayout } from './admin/components/AgencyLayout.jsx'

const AboutPage = lazy(() => import('./pages/public/AboutPage.jsx').then((module) => ({ default: module.AboutPage })))
const AwarenessPage = lazy(() => import('./pages/public/AwarenessPage.jsx').then((module) => ({ default: module.AwarenessPage })))
const ArticlePage = lazy(() => import('./pages/public/AwarenessPage.jsx').then((module) => ({ default: module.ArticlePage })))
const HomePage = lazy(() => import('./pages/public/HomePage.jsx').then((module) => ({ default: module.HomePage })))
const InsightsPage = lazy(() => import('./pages/public/InsightsPage.jsx').then((module) => ({ default: module.InsightsPage })))
const MapPage = lazy(() => import('./pages/public/MapPage.jsx').then((module) => ({ default: module.MapPage })))
const ReportDetailsPage = lazy(() => import('./pages/public/ReportDetailsPage.jsx').then((module) => ({ default: module.ReportDetailsPage })))
const ReportFormPage = lazy(() => import('./pages/public/ReportFormPage.jsx').then((module) => ({ default: module.ReportFormPage })))
const ReportsPage = lazy(() => import('./pages/public/ReportsPage.jsx').then((module) => ({ default: module.ReportsPage })))
const ActivityPage = lazy(() => import('./admin/pages/ActivityPage.jsx').then((module) => ({ default: module.ActivityPage })))
const AgencyLoginPage = lazy(() => import('./admin/pages/AgencyLoginPage.jsx').then((module) => ({ default: module.AgencyLoginPage })))
const AgencyOverview = lazy(() => import('./admin/pages/AgencyOverview.jsx').then((module) => ({ default: module.AgencyOverview })))
const AgencyReportDetailsPage = lazy(() => import('./admin/pages/AgencyReportDetailsPage.jsx').then((module) => ({ default: module.AgencyReportDetailsPage })))
const AgencyReportsPage = lazy(() => import('./admin/pages/AgencyReportsPage.jsx').then((module) => ({ default: module.AgencyReportsPage })))
const AnalyticsPage = lazy(() => import('./admin/pages/AnalyticsPage.jsx').then((module) => ({ default: module.AnalyticsPage })))
const MonitoringPage = lazy(() => import('./admin/pages/MonitoringPage.jsx').then((module) => ({ default: module.MonitoringPage })))
const SettingsPage = lazy(() => import('./admin/pages/SettingsPage.jsx').then((module) => ({ default: module.SettingsPage })))

export default function AppRoutes() {
  return <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}><Routes>
    <Route element={<PublicLayout />}>
      <Route index element={<HomePage />} />
      <Route path="map" element={<MapPage />} />
      <Route path="reports" element={<ReportsPage />} />
      <Route path="reports/:id" element={<ReportDetailsPage />} />
      <Route path="report" element={<ReportFormPage />} />
      <Route path="insights" element={<InsightsPage />} />
      <Route path="awareness" element={<AwarenessPage />} />
      <Route path="awareness/:slug" element={<ArticlePage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="*" element={<NotFound />} />
    </Route>
    <Route path="agency/login" element={<AgencyLoginPage />} />
    <Route path="agency" element={<ProtectedRoute><AgencyLayout /></ProtectedRoute>}>
      <Route index element={<AgencyOverview />} />
      <Route path="reports" element={<AgencyReportsPage />} />
      <Route path="reports/:id" element={<AgencyReportDetailsPage />} />
      <Route path="monitoring" element={<MonitoringPage />} />
      <Route path="analytics" element={<AnalyticsPage />} />
      <Route path="activity" element={<ActivityPage />} />
      <Route path="settings" element={<SettingsPage />} />
    </Route>
  </Routes></Suspense>
}
