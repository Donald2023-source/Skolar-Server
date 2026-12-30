/*
  Warnings:

  - You are about to drop the column `code` on the `SchoolClass` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "SchoolClass_organizationId_code_key";

-- AlterTable
ALTER TABLE "SchoolClass" DROP COLUMN "code";
