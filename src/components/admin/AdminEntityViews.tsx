"use client";

import { ChildrenView, FamiliesView, EnrollmentView, ClassroomsView, StaffView } from "@/components/admin/AdminPeopleViews";
import { AttendanceView, EducationView, ReportsView, CommunicationView, FinanceView, HealthView, IncidentsView, EventsView, TransportationView } from "@/components/admin/AdminOperationsViews";
import { BranchesView, AnalyticsView, RolesView, SettingsView } from "@/components/admin/AdminSystemViews";
import type { NestData } from "@/lib/types";

export function AdminEntityViews({ view, data, navigate, notify }: { view: string; data: NestData; navigate: (view: string) => void; notify: (message: string) => void }) {
  switch (view) {
    case "children": return <ChildrenView data={data} />;
    case "families": return <FamiliesView data={data} />;
    case "enrollment": return <EnrollmentView data={data} />;
    case "classrooms": return <ClassroomsView data={data} />;
    case "staff": return <StaffView data={data} />;
    case "attendance": return <AttendanceView data={data} />;
    case "education": return <EducationView data={data} />;
    case "reports": return <ReportsView data={data} />;
    case "communication": return <CommunicationView data={data} />;
    case "finance": return <FinanceView data={data} />;
    case "health": return <HealthView data={data} />;
    case "incidents": return <IncidentsView data={data} />;
    case "events": return <EventsView data={data} />;
    case "transportation": return <TransportationView data={data} />;
    case "branches": return <BranchesView />;
    case "analytics": return <AnalyticsView />;
    case "roles": return <RolesView />;
    case "settings": return <SettingsView />;
    default: return <ChildrenView data={data} />;
  }
}
