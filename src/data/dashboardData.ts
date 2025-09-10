import { DashboardData } from "../types/dashboard";

export const initialDashboardData: DashboardData = {
  categories: [
    {
      id: "cspm-executive",
      name: "CSPM Executive Dashboard",
      widgets: [
        {
          id: "widget-1",
          name: "Cloud Accounts",
          text: "Connected: 2\nNot Connected: 2",
          categoryId: "cspm-executive",
        },
        {
          id: "widget-2",
          name: "Cloud Account Risk Assessment",
          text: "Failed: 1689 (68%)\nWarning: 681 (27%)\nNot Available: 36 (1%)\nPassed: 7253 (4%)",
          categoryId: "cspm-executive",
        },
      ],
    },
    {
      id: "cwpp-dashboard",
      name: "CWPP Dashboard",
      widgets: [
        {
          id: "widget-3",
          name: "Top 5 Namespace Specific Alerts",
          text: "No Graph data available!",
          categoryId: "cwpp-dashboard",
        },
        {
          id: "widget-4",
          name: "Workload Alerts",
          text: "No Graph data available!",
          categoryId: "cwpp-dashboard",
        },
      ],
    },
    {
      id: "registry-scan",
      name: "Registry Scan",
      widgets: [
        {
          id: "widget-5",
          name: "Image Risk Assessment",
          text: "Total Vulnerabilities: 1470\nCritical: 9\nHigh: 150",
          categoryId: "registry-scan",
        },
        {
          id: "widget-6",
          name: "Image Security Issues",
          text: "Total Images: 1470\nCritical: 2\nHigh: 2",
          categoryId: "registry-scan",
        },
      ],
    },
  ],
};
