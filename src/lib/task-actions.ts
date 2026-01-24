"use server"
import prisma from "@/lib/prisma";
import {ITask} from "@/models/Task";

// Get Tasks Action
export async function getTasksAction(userId: string) {
    try {
        const user = await prisma.user.findUnique({where: {id: userId}});
        if (!user) {
            throw new Error("User not found");
        }
        const tasks = await prisma.task.findMany({
            where: {
                userId: userId
            },

        })
        return JSON.parse(JSON.stringify(tasks))
    }catch(error) {
        console.error("Error fetching tasks",error)
        throw error instanceof Error ? error : new Error("Error fetching tasks")
    }
}
//Create taskAction
export async function createTaskAction(
    task: {
        name: string;
        description: string;
        dueDate?: Date
    },
    userId?: string): Promise<ITask> {
    try {
        if (!userId) {
            throw new Error("User id required to create task");
        }
        const user = await prisma.user.findUnique({where: {id: userId}});
        if (!user) {
            throw new Error("User not found");
        }
        const {name, description, dueDate} = task
        if (!name || name.trim() === "") {
            throw new Error("Task name is required");
        }
        const newTask = await prisma.task.create({
            data: {
                userId: userId,
                name: name.trim(),
                description: description?.trim() || undefined,
                dueDate: dueDate || undefined,
                completed: false,
            }
        })
        return JSON.parse(JSON.stringify(newTask))
    }catch(error) {
        console.error("Error creating task",error)
        throw error instanceof Error ? error : new Error("Error creating task")
    }
}
//Update taskAction
export async function updateTaskAction(taskId: string, task: { name?: string; description?: string; dueDate?: Date; completed?: boolean}, userId: string) : Promise<ITask>{
    try {
        const user = await prisma.user.findUnique({where: {id: userId}})
        const taskToUpdate = await prisma.task.findUnique({where: {id: taskId}});
        if (!user) {
            throw new Error("User not found");
        }
        if (!taskToUpdate) {
            throw new Error("Task not found");
        }
        if (taskToUpdate.userId !== userId) {
            throw new Error("Not authorized to update this task");
        }
        const updatedTask = await prisma.task.update({where: {id: taskId}, data: {...task}})
            return JSON.parse(JSON.stringify(updatedTask));

    }catch(error) {
        console.error("Error updating task",error)
            throw error instanceof Error ? error : new Error("Error updating task")

    }
}

//Delete TaskAction
export async function deleteTaskAction(taskId: string, userId: string): Promise<ITask> {
    const user = await prisma.user.findUnique({where: {id: userId}});
    if (!user) {
        throw new Error("User not found");
    }
    const taskToDelete = await prisma.task.findUnique({where: {id: taskId}});
    if (!taskToDelete) {
        throw new Error("Task not found");
    }
    if (taskToDelete.userId !== userId) {
        throw new Error("Not authorized to delete this task");
    }
    const deleted = await prisma.task.delete({where: {id: taskId}});
    return JSON.parse(JSON.stringify(deleted));

}

export async function toggleTaskCompletionAction(
    taskId: string,
    currentStatus: boolean,
    userId: string
) {

    return updateTaskAction(taskId, {completed: !currentStatus }, userId)
}

