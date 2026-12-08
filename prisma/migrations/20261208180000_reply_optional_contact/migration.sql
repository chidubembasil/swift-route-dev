-- A contact message can have more than one reply, and a reply can be an email that doesn't answer
-- a message (like a price sent for a quote), so contact_id is no longer unique or required.
DROP INDEX "reply_contact_id_key";
ALTER TABLE "reply" ALTER COLUMN "contact_id" DROP NOT NULL;
CREATE INDEX "reply_contact_id_idx" ON "reply"("contact_id");
