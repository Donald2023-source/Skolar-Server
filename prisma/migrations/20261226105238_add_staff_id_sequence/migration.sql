-- CreateTable
CREATE TABLE "StaffIdSequence" (
    "id" SERIAL NOT NULL,
    "organizationId" INTEGER NOT NULL,
    "lastSequence" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "StaffIdSequence_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "StaffIdSequence_organizationId_key" ON "StaffIdSequence"("organizationId");

-- AddForeignKey
ALTER TABLE "StaffIdSequence" ADD CONSTRAINT "StaffIdSequence_organizationId_fkey" FOREIGN KEY ("organizationId") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
