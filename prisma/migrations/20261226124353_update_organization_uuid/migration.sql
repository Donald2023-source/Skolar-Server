/*
  Warnings:

  - The primary key for the `Organization` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `classCode` on the `StudentIdSequence` table. All the data in the column will be lost.
  - You are about to drop the column `prefix` on the `StudentIdSequence` table. All the data in the column will be lost.
  - You are about to drop the column `year` on the `StudentIdSequence` table. All the data in the column will be lost.
  - The primary key for the `Teacher` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[organizationId,studentCode]` on the table `Student` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[organizationId,year,seqNumber]` on the table `Student` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[organizationId,admissionYear]` on the table `StudentIdSequence` will be added. If there are existing duplicate values, this will fail.
  - Changed the type of `id` on the `Organization` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `organizationId` on the `StaffIdSequence` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `organizationId` on the `Student` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `admissionYear` to the `StudentIdSequence` table without a default value. This is not possible if the table is not empty.
  - Added the required column `organizationId` to the `StudentIdSequence` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `id` on the `Teacher` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `organizationId` on the `Teacher` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "StaffIdSequence" DROP CONSTRAINT "StaffIdSequence_organizationId_fkey";

-- DropForeignKey
ALTER TABLE "Student" DROP CONSTRAINT "Student_organizationId_fkey";

-- DropForeignKey
ALTER TABLE "Teacher" DROP CONSTRAINT "Teacher_organizationId_fkey";

-- DropIndex
DROP INDEX "Student_email_key";

-- DropIndex
DROP INDEX "Student_studentCode_key";

-- DropIndex
DROP INDEX "Student_year_entryClassId_seqNumber_key";

-- DropIndex
DROP INDEX "StudentIdSequence_prefix_year_classCode_key";

-- AlterTable
ALTER TABLE "Organization" DROP CONSTRAINT "Organization_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ADD CONSTRAINT "Organization_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "StaffIdSequence" DROP COLUMN "organizationId",
ADD COLUMN     "organizationId" UUID NOT NULL;

-- AlterTable
ALTER TABLE "Student" DROP COLUMN "organizationId",
ADD COLUMN     "organizationId" UUID NOT NULL;

-- AlterTable
ALTER TABLE "StudentIdSequence" DROP COLUMN "classCode",
DROP COLUMN "prefix",
DROP COLUMN "year",
ADD COLUMN     "admissionYear" INTEGER NOT NULL,
ADD COLUMN     "organizationId" UUID NOT NULL;

-- AlterTable
ALTER TABLE "Teacher" DROP CONSTRAINT "Teacher_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
DROP COLUMN "organizationId",
ADD COLUMN     "organizationId" UUID NOT NULL,
ADD CONSTRAINT "Teacher_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE UNIQUE INDEX "StaffIdSequence_organizationId_key" ON "StaffIdSequence"("organizationId");

-- CreateIndex
CREATE INDEX "Student_organizationId_idx" ON "Student"("organizationId");

-- CreateIndex
CREATE UNIQUE INDEX "Student_organizationId_studentCode_key" ON "Student"("organizationId", "studentCode");

-- CreateIndex
CREATE UNIQUE INDEX "Student_organizationId_year_seqNumber_key" ON "Student"("organizationId", "year", "seqNumber");

-- CreateIndex
CREATE UNIQUE INDEX "StudentIdSequence_organizationId_admissionYear_key" ON "StudentIdSequence"("organizationId", "admissionYear");

-- CreateIndex
CREATE INDEX "Teacher_organizationId_idx" ON "Teacher"("organizationId");

-- CreateIndex
CREATE UNIQUE INDEX "Teacher_organizationId_staffId_key" ON "Teacher"("organizationId", "staffId");

-- AddForeignKey
ALTER TABLE "Teacher" ADD CONSTRAINT "Teacher_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Student" ADD CONSTRAINT "Student_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StudentIdSequence" ADD CONSTRAINT "StudentIdSequence_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StaffIdSequence" ADD CONSTRAINT "StaffIdSequence_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
