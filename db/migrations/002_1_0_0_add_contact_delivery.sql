-- Track email delivery status on contact submissions so no inquiry is ever silently lost.

ALTER TABLE contact_submissions
  ADD COLUMN IF NOT EXISTS email_status VARCHAR(32) NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS email_id VARCHAR(255),
  ADD COLUMN IF NOT EXISTS email_error TEXT;

CREATE INDEX IF NOT EXISTS idx_contact_email_status ON contact_submissions(email_status);
