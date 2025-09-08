/**
 * Demande la permission à l'utilisateur pour afficher des notifications.
 * @returns {Promise<boolean>} - True si la permission est accordée, false sinon.
 */
export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.log("Ce navigateur ne supporte pas les notifications.");
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      console.log('Permission pour les notifications accordée.');
      return true;
    } else {
      console.log('Permission pour les notifications refusée.');
      return false;
    }
  } catch (error) {
    console.error("Erreur lors de la demande de permission:", error);
    return false;
  }
};

/**
 * Planifie une notification pour une tâche donnée.
 * @param {object} task - La tâche pour laquelle planifier une notification.
 */
export const scheduleNotification = (task) => {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return; // Ne rien faire si les notifications ne sont pas supportées ou autorisées
  }

  if (!task.deadline) {
    return; // Pas de deadline, pas de notification
  }

  const deadlineTime = new Date(task.deadline).getTime();
  const now = new Date().getTime();

  // On ne planifie que pour les deadlines futures
  if (deadlineTime > now) {
    // Pour la démo, on planifie la notif 10 secondes après la création/modif.
    // Dans une vraie app, on calculerait le temps restant avant la deadline.
    const notificationTime = now + 10000; // 10 secondes

    // Pour une vraie app, le calcul serait :
    // const notificationTime = deadlineTime - (10 * 60 * 1000); // 10 minutes avant

    if (notificationTime > now) {
      setTimeout(() => {
        const notification = new Notification("Rappel de tâche: SmartTasks", {
          body: `Votre tâche "${task.title}" arrive à échéance !`,
          icon: '/vite.svg', // Optionnel: une icône pour la notification
          tag: task.id, // Un tag unique pour pouvoir la manipuler plus tard (ex: l'annuler)
        });
      }, notificationTime - now);

      console.log(`Notification planifiée pour la tâche "${task.title}" à ${new Date(notificationTime).toLocaleTimeString()}`);
    }
  }
};
