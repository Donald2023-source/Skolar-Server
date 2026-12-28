/*
  Warnings:

  - A unique constraint covering the columns `[code]` on the table `Teacher` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `code` to the `Teacher` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Teacher" ADD COLUMN     "code" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Teacher_code_key" ON "Teacher"("code");
