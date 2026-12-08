/*
  Warnings:

  - The `what_it_is` column on the `quote` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `when` to the `quote` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "quote" ADD COLUMN     "when" TIMESTAMP(3) NOT NULL,
DROP COLUMN "what_it_is",
ADD COLUMN     "what_it_is" TEXT[];
