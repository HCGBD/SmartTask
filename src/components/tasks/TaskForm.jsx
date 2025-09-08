import { useState, useEffect } from 'react';
import { addTask, updateTask } from '@/lib/SupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from 'lucide-react';

export default function TaskForm({ onTaskAdded, onTaskUpdated, closeDialog, initialData = null }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('moyen');
  const [deadline, setDeadline] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isEditMode = initialData !== null;
  const priorities = ['faible', 'moyen', 'eleve'];

  useEffect(() => {
    if (isEditMode) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setPriority(initialData.priority || 'moyen');
      setDeadline(initialData.deadline ? initialData.deadline.split('T')[0] : '');
    }
  }, [initialData, isEditMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) {
      setError('Le titre est obligatoire.');
      return;
    }

    setLoading(true);
    setError(null);

    const taskData = {
      title,
      description,
      priority,
      deadline: deadline || null,
    };

    try {
      if (isEditMode) {
        const updatedTask = await updateTask(initialData.id, taskData);
        onTaskUpdated(updatedTask); // Callback for update
      } else {
        const newTask = await addTask(taskData);
        onTaskAdded(newTask); // Callback for create
      }
      closeDialog();
    } catch (err) {
      setError(`Erreur lors de la ${isEditMode ? 'mise à jour' : 'création'} de la tâche.`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-muted-foreground mb-1">Titre</label>
        <Input 
          id="title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="Ex: Finaliser le rapport"
        />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-muted-foreground mb-1">Description</label>
        <Input // Replace with a proper Textarea component later
          id="description" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="(Optionnel)"
        />
      </div>
      <div>
        <label htmlFor="priority" className="block text-sm font-medium text-muted-foreground mb-1">Priorité</label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              <span>{priority.charAt(0).toUpperCase() + priority.slice(1)}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-full">
            {priorities.map((p) => (
              <DropdownMenuItem key={p} onSelect={() => setPriority(p)}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div>
        <label htmlFor="deadline" className="block text-sm font-medium text-muted-foreground mb-1">Deadline</label>
        <Input 
          id="deadline" 
          type="date" 
          value={deadline} 
          onChange={(e) => setDeadline(e.target.value)} 
        />
      </div>
      
      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="ghost" onClick={closeDialog}>Annuler</Button>
        <Button type="submit" disabled={loading}>
          {loading ? (isEditMode ? 'Enregistrement...' : 'Ajout en cours...') : (isEditMode ? 'Enregistrer les modifications' : 'Ajouter la tâche')}
        </Button>
      </div>
    </form>
  );
}
