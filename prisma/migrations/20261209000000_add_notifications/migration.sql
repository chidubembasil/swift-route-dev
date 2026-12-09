-- CreateEnum
CREATE TYPE "notification_type" AS ENUM ('NEW_QUOTE', 'QUOTE_ACCEPTED', 'QUOTE_REJECTED', 'NEW_BOOKING', 'NEW_SHIPMENT', 'SHIPMENT_STATUS_UPDATED', 'SHIPMENT_DELIVERED');

-- CreateTable
CREATE TABLE "notifications" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "admin_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "type" "notification_type" NOT NULL,
    "related_entity_id" UUID,
    "related_entity_type" TEXT,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "read_at" TIMESTAMP(6),
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT now(),
    "updated_at" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "notifications_admin_id_fkey" FOREIGN KEY ("admin_id") REFERENCES "admins"("id") ON DELETE CASCADE
);

-- CreateIndex
CREATE INDEX "notifications_admin_id_is_read_idx" ON "notifications"("admin_id", "is_read");

-- CreateIndex
CREATE INDEX "notifications_admin_id_created_at_idx" ON "notifications"("admin_id", "created_at");

-- CreateIndex
CREATE INDEX "notifications_admin_id_is_read_created_at_idx" ON "notifications"("admin_id", "is_read", "created_at");
