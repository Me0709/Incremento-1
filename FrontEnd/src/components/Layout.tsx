import { type ReactNode } from "react";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 p-6 flex-1 bg-gray-50 min-h-screen">
        {children}
      </main>
    </div>
  );
}

export default Layout;
