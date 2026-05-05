import { TabBar } from "@/components/layout/TabBar";

export default function TabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-ink">
      {children}
      <TabBar />
    </div>
  );
}
