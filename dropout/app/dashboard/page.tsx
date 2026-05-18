import StateAnalytics from "@/components/dashboard/state-analytics";
import { readDropoutData } from "@/lib/dataTransform";

async function getDashboardData() {
  try {
    const data = await readDropoutData();
    // Convert to plain objects for passing to Client Components
    return JSON.parse(JSON.stringify(data));
  } catch (error) {
    console.error('Error reading Excel file:', error);
    return [];
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData();

  return <StateAnalytics data={data} />;
}
