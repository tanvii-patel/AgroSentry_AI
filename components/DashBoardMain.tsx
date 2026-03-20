"use client";
import { useEffect, useState } from "react";
import DiseaseDetection from "@/components/DiseaseDetection";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Sidebar, SidebarBody, SidebarLink } from "./sidebar";
import {
  IconArrowLeft,
  IconBrandTabler,
  IconSettings,
  IconUserBolt,
  IconDrone,
  IconCpu,
  IconMap2,
} from "@tabler/icons-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { UserButton, useUser } from "@clerk/nextjs";
import { FlightControlDashboard } from "./FlightControlDashboard";
import { IconEye } from "@tabler/icons-react";
import { ComputerVisionDashboard } from "@/components/ComputerVisionDashboard";
import { SprayIntelligenceDashboard } from "@/components/spray/SprayIntelligenceDashboard";
import { CommandCenter } from "./command/CommandCenter";
import MissionPlanner from "@/components/MissionPlanner";

/* ✅ NEW TYPE */
type AIData = {
  risk: number;
  severity: number;
  final_score: number;
  status: string;
};

export function DashBoardMain({ initialView }: { initialView?: string }) {
  const { user, isLoaded } = useUser();

  const [open, setOpen] = useState(false);
  const [activeView, setActiveView] = useState(initialView || "overview");

  const links = [
    {
      label: "Command Center",
      onClick: () => setActiveView("overview"),
      icon: <IconBrandTabler className="h-5 w-5" />,
    },
    {
      label: "Community Insights",
      onClick: () => setActiveView("community"),
      icon: <IconSettings className="h-5 w-5" />,
    },
    {
      label: "Profile",
      onClick: () => setActiveView("profile"),
      icon: <IconUserBolt className="h-5 w-5" />,
    },
    {
      label: "Flight Control",
      onClick: () => setActiveView("flight-control"),
      icon: <IconDrone className="h-5 w-5" />,
    },
    {
      label: "Computer Vision",
      onClick: () => setActiveView("computer-vision"),
      icon: <IconEye className="h-5 w-5" />,
    },
    {
      label: "Spray Intelligence",
      onClick: () => setActiveView("spray-intelligence"),
      icon: <IconCpu className="h-5 w-5" />,
    },
    {
      label: "Mission Planner",
      onClick: () => setActiveView("mission-planner"),
      icon: <IconMap2 className="h-5 w-5" />,
    },

    /* ✅ NEW AI OPTION */
    {
      label: "Disease Detection AI",
      onClick: () => setActiveView("disease-detection"),
      icon: <IconCpu className="h-5 w-5" />,
    },

    {
      label: "Settings",
      href: "#",
      icon: <IconSettings className="h-5 w-5" />,
    },
    {
      label: "Logout",
      href: "#",
      icon: <IconArrowLeft className="h-5 w-5" />,
    },
  ];

  return (
    <div className="flex h-screen">
      <Sidebar open={open} setOpen={setOpen} animate={false}>
        <SidebarBody className="justify-between">
          <div>
            <Logo />
            <div className="mt-8 flex flex-col gap-2">
              {links.map((link, idx) => (
                <div key={idx} onClick={link.onClick}>
                  <SidebarLink link={link} />
                </div>
              ))}
            </div>
          </div>

          <SidebarLink
            link={{
              label: isLoaded ? user?.fullName || "User" : "Loading...",
              href: "#",
              icon: <UserButton afterSignOutUrl="/" />,
            }}
          />
        </SidebarBody>
      </Sidebar>

      <Dashboard activeView={activeView} />
    </div>
  );
}

/* ---------------- DASHBOARD ---------------- */

const Dashboard = ({ activeView }: { activeView: string }) => {
  const [data, setData] = useState<any[]>([]);
  const [summary, setSummary] = useState("");
  const [regionScore, setRegionScore] = useState(0);

  /* ✅ NEW AI STATE */
  const [aiData, setAiData] = useState<AIData>({
    risk: 0,
    severity: 0,
    final_score: 0,
    status: "Loading...",
  });

  const hasCritical = data.some((item) => item.risk === "High");

  useEffect(() => {
    /* COMMUNITY */
    fetch("/api/community")
      .then((res) => res.json())
      .then((res) => {
        setData(res.analysis || []);
        setSummary(res.aiSummary || "");
        setRegionScore(res.regionScore || 0);
      });

    /* ✅ AI LIVE FETCH */
    const fetchAI = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/ai-data");
        const newData = await res.json();

        setAiData({
          risk: Number(newData.risk ?? 0),
          severity: Number(newData.severity ?? 0),
          final_score: Number(newData.final_score ?? 0),
          status: newData.status ?? "No Data",
        });
      } catch (err) {
        console.error("AI error:", err);
      }
    };

    fetchAI();
    const interval = setInterval(fetchAI, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-1">
      <div className="flex flex-1 flex-col p-6">

        {/* ✅ NEW VIEW */}
        {activeView === "disease-detection" && (
          <DiseaseDetection aiData={aiData} />
        )}

        {activeView === "community" && (
          <>
            {hasCritical && (
              <div className="bg-red-600 text-white p-4 rounded-xl">
                🚨 Critical Alert
              </div>
            )}
          </>
        )}

        {activeView === "flight-control" && <FlightControlDashboard />}
        {activeView === "computer-vision" && <ComputerVisionDashboard />}
        {activeView === "spray-intelligence" && <SprayIntelligenceDashboard />}
        {activeView === "mission-planner" && <MissionPlanner />}
        {activeView === "overview" && <CommandCenter />}
      </div>
    </div>
  );
};

/* LOGO */

export const Logo = () => (
  <a className="flex items-center space-x-2">
    <div className="h-5 w-6 bg-black dark:bg-white" />
    <motion.span>AgroSentry</motion.span>
  </a>
);