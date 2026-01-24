"use server"
import prisma from "@/lib/prisma";
import {verifySession} from "@/lib/dal";
import {can} from "@/lib/utils";
import {Task} from "@/generated/prisma/client";

// Get Tasks Action
export async function getTasksAction(userId: string): Promise<Task[]> {
    try {
        const { user } = await verifySession();
        if (!can(user, "read_tasks")) {
            throw new Error("You are not authorized to perform this action");
        }
        if (!userId) {
            throw new Error("User ID is required");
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
    }): Promise<Task> {
    try {
        const { user } = await verifySession();
        if (!can(user, "create_tasks")) {
            throw new Error("You are not authorized to perform this action");
        }
        const {name, description, dueDate} = task
        if (!name || name.trim() === "") {
            throw new Error("Task name is required");
        }
        const newTask = await prisma.task.create({
            data: {
                userId: user.id,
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
export async function updateTaskAction(
    taskId: string,
    updates: {
        name?: string;
        description?: string;
        dueDate?: Date;
        completed?: boolean;
    },
    userId: string,
): Promise<Task>{
    try {
        const { user } = await verifySession();
        if (!can(user, "update_tasks")) {
            throw new Error("You are not authorized to perform this action");
        }
        if (!userId) {
            throw new Error("User ID is required");
        }
        const { name, description, dueDate, completed } = updates;
        const task = await prisma.task.findUnique({
            where: {
                id: taskId,
                userId: user.id
            }
        });

        if (!task) {
            throw new Error("Task not found or unauthorized");
        }
        // Update fields
        if (name !== undefined) task.name = name.trim();
        if (description !== undefined) task.description = description?.trim() || null;
        if (dueDate !== undefined) task.dueDate = dueDate || null;
        if (completed !== undefined) task.completed = completed;

        const updatedTask = await prisma.task.update({where: {id: taskId}, data: {...task}})
            return JSON.parse(JSON.stringify(updatedTask));

    }catch(error) {
        console.error("Error updating task",error)
            throw error instanceof Error ? error : new Error("Error updating task")

    }
}

//Delete TaskAction
export async function deleteTaskAction(taskId: string, userId: string): Promise<void> {
    try {
        const { user } = await verifySession();
        if (!can(user, "delete_tasks")) {
            throw new Error("You are not authorized to perform this action");
        }
        if (!userId) {
            throw new Error("User ID is required");
        }
        //Verify user owns this task before deleting
        const task = await prisma.task.findUnique({
            where: {
                id: taskId,
                userId: user.id
            }
        });
        if (!task) {
            throw new Error("Task not found or unauthorized");
        }
        await prisma.task.delete({where: {id: taskId}});
    }catch (error) {
        console.error("Error deleting task:", error);
        throw error instanceof Error ? error : new Error("Failed to delete task");
    }
}

export async function toggleTaskCompletionAction(
    taskId: string,
    currentStatus: boolean,
    userId: string
): Promise<Task> {

    return updateTaskAction(taskId, {completed: !currentStatus }, userId)
}

