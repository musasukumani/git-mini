import { activity, issues, profile, pullRequests, repositories } from "@/data/mock-data";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

export default function HomePage() {
  return (
    <DashboardOverview
      profile={profile}
      repositories={repositories}
      issues={issues}
      pullRequests={pullRequests}
      activity={activity}
    />
  );
}
