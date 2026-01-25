/*
  Warnings:

  - You are about to drop the column `createdBy` on the `tasks` table. All the data in the column will be lost.
  - You are about to drop the column `permissions` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "tasks" DROP COLUMN "createdBy";

-- AlterTable
ALTER TABLE "user" DROP COLUMN "permissions",
DROP COLUMN "role";
