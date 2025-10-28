/*
  Warnings:

  - Added the required column `slug` to the `projects` table without a default value. This is not possible if the table is not empty.
  - Added the required column `completedOn` to the `tasks` table without a default value. This is not possible if the table is not empty.
  - Added the required column `taskPriorityId` to the `tasks` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedOn` to the `tasks` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "slug" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "tasks" ADD COLUMN     "completedOn" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "taskPriorityId" INTEGER NOT NULL,
ADD COLUMN     "updatedOn" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "task_priority" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "task_priority_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_roles" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "project_roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "comments" (
    "id" SERIAL NOT NULL,
    "content" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "createdOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "comments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
