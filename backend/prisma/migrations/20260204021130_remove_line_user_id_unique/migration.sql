BEGIN TRY

BEGIN TRAN;

-- DropIndex
ALTER TABLE [dbo].[users] DROP CONSTRAINT [users_lineUserId_key];

-- CreateIndex
CREATE NONCLUSTERED INDEX [users_lineUserId_idx] ON [dbo].[users]([lineUserId]);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
