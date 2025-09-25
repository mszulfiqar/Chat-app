/*
  Warnings:

  - Added the required column `expeiresAt` to the `Profile` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Profile" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "expeiresAt" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "public"."VerifiactionTokens" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "userID" TEXT NOT NULL,
    "expeiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VerifiactionTokens_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "VerifiactionTokens_token_key" ON "public"."VerifiactionTokens"("token");

-- AddForeignKey
ALTER TABLE "public"."VerifiactionTokens" ADD CONSTRAINT "VerifiactionTokens_userID_fkey" FOREIGN KEY ("userID") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
