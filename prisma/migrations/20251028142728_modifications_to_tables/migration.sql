/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `projects` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `createdOn` to the `projects` table without a default value. This is not possible if the table is not empty.
  - Added the required column `estimatedDeadline` to the `projects` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "createdOn" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "estimatedDeadline" TIMESTAMP(3) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "projects_slug_key" ON "projects"("slug");
