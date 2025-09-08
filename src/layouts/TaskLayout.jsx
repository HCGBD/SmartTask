import { useState, useEffect } from "react";
import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import TaskList from "@/components/Tasks/TaskList.jsx";
import TaskCreateDialog from "@/components/Tasks/TaskCreateDialog";
import TaskEditDialog from "@/components/Tasks/TaskEditDialog";
import StatisticsPage from "@/pages/StatisticsPage.jsx";
import { getTasks, updateTask, deleteTask } from "@/lib/SupabaseClient";
import { requestNotificationPermission, scheduleNotification } from "@/lib/notificationManager";
import { Activity, CreditCard, DollarSign, CheckCircle } from "lucide-react"
import { Routes, Route } from 'react-router-dom';

export default function TaskLayout() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    // Demande de permission pour les notifications au chargement
    requestNotificationPermission();

    const fetchTasks = async () => {
      try {
        setLoading(true);
        const tasksData = await getTasks();
        setTasks(tasksData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const handleTaskAdded = (newTask) => {
    setTasks((prevTasks) => [newTask, ...prevTasks]);
    scheduleNotification(newTask);
  };

  // Pour la checkbox "complété"
  const handleToggleComplete = async (taskId, updates) => {
    try {
      const updatedTask = await updateTask(taskId, updates);
      setTasks((prevTasks) => 
        prevTasks.map((task) => (task.id === taskId ? updatedTask : task))
      );
    } catch (error) {
      console.error("Erreur lors de la mise à jour de la tâche:", error);
    }
  };

  // Pour le formulaire de modification
  const handleTaskEdited = (updatedTask) => {
    setTasks((prevTasks) => 
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    scheduleNotification(updatedTask);
    setEditingTask(null); // Ferme la dialogue
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
      try {
        await deleteTask(taskId);
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
        // Idéalement, il faudrait aussi annuler la notification si elle existe
      } catch (error) {
        console.error("Erreur lors de la suppression de la tâche:", error);
      }
    }
  };

  // Calcul des statistiques
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          {/* ... header content ... */}
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tâches totales</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalTasks}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">En attente</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{pendingTasks}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Terminées</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{completedTasks}</div>
              </CardContent>
            </Card>
          </div>
          <Routes>
            <Route path="/" element={
              <div className="flex justify-center">
                <Card className="xl:col-span-2 w-full max-w-3xl">
                  <CardHeader className="flex flex-row items-center">
                    <div className="grid gap-2">
                      <CardTitle>Tâches récentes</CardTitle>
                      <CardDescription>
                        Voici la liste de vos tâches les plus récentes.
                      </CardDescription>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                      <TaskCreateDialog onTaskAdded={handleTaskAdded} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <TaskList 
                      tasks={tasks} 
                      loading={loading} 
                      error={error} 
                      onUpdateTask={handleToggleComplete} // Pour la checkbox
                      onDeleteTask={handleDeleteTask}
                      onEditTask={setEditingTask}
                    />
                  </CardContent>
                </Card>
              </div>
            } />
            <Route path="/statistics" element={<StatisticsPage tasks={tasks} />} />
          </Routes>
        </main>
        <TaskEditDialog 
          task={editingTask}
          isOpen={!!editingTask}
          onOpenChange={(isOpen) => !isOpen && setEditingTask(null)}
          onTaskUpdated={handleTaskEdited} // Pour le formulaire d'édition
        />
      </SidebarInset>
    </SidebarProvider>
  )
}