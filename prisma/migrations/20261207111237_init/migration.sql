/*
  Warnings:

  - A unique constraint covering the columns `[contact_id]` on the table `reply` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `contact_id` to the `reply` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "reply" ADD COLUMN     "contact_id" UUID NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "reply_contact_id_key" ON "reply"("contact_id");

-- AddForeignKey
ALTER TABLE "reply" ADD CONSTRAINT "reply_contact_id_fkey" FOREIGN KEY ("contact_id") REFERENCES "contact_form"("id") ON DELETE CASCADE ON UPDATE CASCADE;
