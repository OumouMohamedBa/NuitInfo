import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';
import { db } from './firebase';
import { Task } from '@/types/task';

const TASKS_COLLECTION = 'tasks';

export const taskService = {
  async createTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const tasksRef = collection(db, TASKS_COLLECTION);
    const newTaskRef = doc(tasksRef);
    const now = new Date();
    
    const task: Task = {
      ...taskData,
      id: newTaskRef.id,
      createdAt: now,
      updatedAt: now,
    };
    
    await setDoc(newTaskRef, task);
    return newTaskRef.id;
  },

  async getTask(taskId: string): Promise<Task | null> {
    const taskRef = doc(db, TASKS_COLLECTION, taskId);
    const taskSnap = await getDoc(taskRef);
    
    if (taskSnap.exists()) {
      return taskSnap.data() as Task;
    }
    return null;
  },

  async getUserTasks(userId: string): Promise<Task[]> {
    const tasksRef = collection(db, TASKS_COLLECTION);
    const q = query(
      tasksRef, 
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as Task);
  },

  async updateTask(taskId: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Promise<void> {
    const taskRef = doc(db, TASKS_COLLECTION, taskId);
    
    await updateDoc(taskRef, {
      ...updates,
      updatedAt: new Date(),
    });
  },

  async deleteTask(taskId: string): Promise<void> {
    const taskRef = doc(db, TASKS_COLLECTION, taskId);
    await deleteDoc(taskRef);
  },

  async toggleTaskComplete(taskId: string, completed: boolean): Promise<void> {
    await this.updateTask(taskId, { completed });
  },
};
