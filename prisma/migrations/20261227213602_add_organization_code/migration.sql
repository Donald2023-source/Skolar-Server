/*
  Warnings:

  - You are about to drop the column `code` on the `Teacher` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[code]` on the table `Organization` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[staffId]` on the table `Teacher` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `code` to the `Organization` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Teacher_code_key";

-- DropIndex
DROP INDEX "Teacher_organizationId_staffId_key";

-- AlterTable
ALTER TABLE "Organization" ADD COLUMN     "code" VARCHAR(3) NOT NULL;

-- AlterTable
ALTER TABLE "Teacher" DROP COLUMN "code";

-- CreateIndex
CREATE UNIQUE INDEX "Organization_code_key" ON "Organization"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Teacher_staffId_key" ON "Teacher"("staffId");
