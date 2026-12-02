/*
  Warnings:

  - You are about to drop the column `account_cents` on the `expenses` table. All the data in the column will be lost.
  - Added the required column `amount_cents` to the `expenses` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "expenses" DROP COLUMN "account_cents",
ADD COLUMN     "amount_cents" INTEGER NOT NULL;
