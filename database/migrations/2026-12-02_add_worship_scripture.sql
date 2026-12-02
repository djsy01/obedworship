ALTER TABLE worship_logs
  ADD COLUMN scripture_ref VARCHAR(100) NULL AFTER description,
  ADD COLUMN scripture_text TEXT NULL AFTER scripture_ref;
