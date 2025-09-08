import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

// --- Fonctions de service pour les tâches ---

/**
 * Récupère toutes les tâches pour l'utilisateur actuellement connecté.
 */
export const getTasks = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Utilisateur non authentifié");

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .order('inserted_at', { ascending: false });

  if (error) {
    console.error("Erreur lors de la récupération des tâches:", error);
    throw error;
  }

  return data;
};

/**
 * Ajoute une nouvelle tâche.
 * @param {object} task - L'objet tâche à ajouter. Ex: { title: 'Ma tâche', description: '... ', priority: 'medium' }
 */
export const addTask = async (task) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Utilisateur non authentifié");

  const { data, error } = await supabase
    .from('tasks')
    .insert([{ ...task, user_id: user.id }])
    .select();

  if (error) {
    console.error("Erreur lors de l'ajout de la tâche:", error);
    throw error;
  }

  return data[0];
};

/**
 * Met à jour une tâche existante.
 * @param {string} id - L'ID de la tâche à mettre à jour.
 * @param {object} updates - Les champs à mettre à jour. Ex: { status: 'completed' }
 */
export const updateTask = async (id, updates) => {
  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', id)
    .select();

  if (error) {
    console.error("Erreur lors de la mise à jour de la tâche:", error);
    throw error;
  }

  return data[0];
};

/**
 * Supprime une tâche.
 * @param {string} id - L'ID de la tâche à supprimer.
 */
export const deleteTask = async (id) => {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);

  if (error) {
    console.error("Erreur lors de la suppression de la tâche:", error);
    throw error;
  }

  return true;
};
