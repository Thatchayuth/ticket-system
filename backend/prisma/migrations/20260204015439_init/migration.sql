BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[users] (
    [id] INT NOT NULL IDENTITY(1,1),
    [lineUserId] NVARCHAR(100),
    [displayName] NVARCHAR(255) NOT NULL,
    [email] NVARCHAR(255),
    [password] NVARCHAR(255),
    [role] NVARCHAR(50) NOT NULL,
    [isActive] BIT NOT NULL CONSTRAINT [users_isActive_df] DEFAULT 1,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [users_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [updatedAt] DATETIME2 NOT NULL,
    CONSTRAINT [users_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [users_lineUserId_key] UNIQUE NONCLUSTERED ([lineUserId]),
    CONSTRAINT [users_email_key] UNIQUE NONCLUSTERED ([email])
);

-- CreateTable
CREATE TABLE [dbo].[categories] (
    [id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(100) NOT NULL,
    [color] NVARCHAR(20) NOT NULL,
    [icon] NVARCHAR(50) NOT NULL,
    [isActive] BIT NOT NULL CONSTRAINT [categories_isActive_df] DEFAULT 1,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [categories_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [categories_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[tickets] (
    [id] INT NOT NULL IDENTITY(1,1),
    [ticketNo] NVARCHAR(20) NOT NULL,
    [lineUserId] NVARCHAR(100) NOT NULL,
    [userName] NVARCHAR(255) NOT NULL,
    [subject] NVARCHAR(500) NOT NULL,
    [description] NVARCHAR(max) NOT NULL,
    [status] NVARCHAR(50) NOT NULL CONSTRAINT [tickets_status_df] DEFAULT 'new',
    [priority] NVARCHAR(20) NOT NULL CONSTRAINT [tickets_priority_df] DEFAULT 'medium',
    [categoryId] INT,
    [assignedTo] INT,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [tickets_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [updatedAt] DATETIME2 NOT NULL,
    [closedAt] DATETIME2,
    CONSTRAINT [tickets_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [tickets_ticketNo_key] UNIQUE NONCLUSTERED ([ticketNo])
);

-- CreateTable
CREATE TABLE [dbo].[ticket_images] (
    [id] INT NOT NULL IDENTITY(1,1),
    [ticketId] INT NOT NULL,
    [imageUrl] NVARCHAR(500) NOT NULL,
    [lineMessageId] NVARCHAR(100),
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [ticket_images_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [ticket_images_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[ticket_logs] (
    [id] INT NOT NULL IDENTITY(1,1),
    [ticketId] INT NOT NULL,
    [action] NVARCHAR(50) NOT NULL,
    [previousValue] NVARCHAR(255),
    [newValue] NVARCHAR(255),
    [changedById] INT,
    [note] NVARCHAR(max),
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [ticket_logs_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [ticket_logs_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateIndex
CREATE NONCLUSTERED INDEX [tickets_status_idx] ON [dbo].[tickets]([status]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [tickets_lineUserId_idx] ON [dbo].[tickets]([lineUserId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [tickets_createdAt_idx] ON [dbo].[tickets]([createdAt]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [tickets_categoryId_idx] ON [dbo].[tickets]([categoryId]);

-- CreateIndex
CREATE NONCLUSTERED INDEX [tickets_assignedTo_idx] ON [dbo].[tickets]([assignedTo]);

-- AddForeignKey
ALTER TABLE [dbo].[tickets] ADD CONSTRAINT [tickets_categoryId_fkey] FOREIGN KEY ([categoryId]) REFERENCES [dbo].[categories]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[tickets] ADD CONSTRAINT [tickets_assignedTo_fkey] FOREIGN KEY ([assignedTo]) REFERENCES [dbo].[users]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[ticket_images] ADD CONSTRAINT [ticket_images_ticketId_fkey] FOREIGN KEY ([ticketId]) REFERENCES [dbo].[tickets]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[ticket_logs] ADD CONSTRAINT [ticket_logs_ticketId_fkey] FOREIGN KEY ([ticketId]) REFERENCES [dbo].[tickets]([id]) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[ticket_logs] ADD CONSTRAINT [ticket_logs_changedById_fkey] FOREIGN KEY ([changedById]) REFERENCES [dbo].[users]([id]) ON DELETE NO ACTION ON UPDATE NO ACTION;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
