export interface ITask extends Document {
    name: string;
    description?: string;
    dueDate?: Date;
    createdBy?: string;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
}