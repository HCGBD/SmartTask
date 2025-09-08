"use client"

import * as React from "react"
import { ListTodo, PieChart, SearchCode } from "lucide-react"
import { supabase } from '@/lib/SupabaseClient';
import logo from '@/assets/img/gn4.jpg';

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTitle,
} from "@/components/ui/sidebar"

const navItems = [
  {
    title: "Tâches",
    url: "/",
    icon: ListTodo,
  },
  {
    title: "Statistiques",
    url: "/statistics",
    icon: PieChart,
  },
];

export function AppSidebar({
  ...props
}) {
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    const session = supabase.auth.getSession();
    setUser(session?.user ?? null);

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);


  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <img src={logo} alt="Logo" className="h-40 w-64 object-center rounded-full " />
        {/* <SidebarTitle>TaskHub</SidebarTitle> */}
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}
