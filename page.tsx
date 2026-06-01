import { getCourses, getMockProfile, getMockActivity } from '@/lib/data';
import DashboardShell from '@/components/DashboardShell';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const [courses, profile, activity] = await Promise.all([
    getCourses(),
    getMockProfile(),
    getMockActivity(),
  ]);

  return <DashboardShell courses={courses} profile={profile} activity={activity} />;
}
