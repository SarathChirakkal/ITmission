-- CreateTable
CREATE TABLE "public"."Role" (
    "RoleID" SERIAL NOT NULL,
    "RoleName" TEXT NOT NULL,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("RoleID")
);

-- CreateTable
CREATE TABLE "public"."User" (
    "UserID" SERIAL NOT NULL,
    "Name" TEXT NOT NULL,
    "Email" TEXT NOT NULL,
    "Mobile" TEXT NOT NULL,
    "Salt" TEXT NOT NULL,
    "PasswordHash" TEXT NOT NULL,
    "RoleID" INTEGER NOT NULL,
    "CreatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("UserID")
);

-- CreateTable
CREATE TABLE "public"."ServiceRequest" (
    "RequestID" SERIAL NOT NULL,
    "UserID" INTEGER NOT NULL,
    "ServiceType" TEXT NOT NULL,
    "Description" TEXT NOT NULL,
    "FeeAmount" DOUBLE PRECISION NOT NULL,
    "Status" TEXT NOT NULL,
    "CreatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ServiceRequest_pkey" PRIMARY KEY ("RequestID")
);

-- CreateTable
CREATE TABLE "public"."AuditLog" (
    "LogID" SERIAL NOT NULL,
    "UserID" INTEGER NOT NULL,
    "Action" TEXT NOT NULL,
    "Timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("LogID")
);

-- CreateIndex
CREATE UNIQUE INDEX "Role_RoleName_key" ON "public"."Role"("RoleName");

-- CreateIndex
CREATE UNIQUE INDEX "User_Email_key" ON "public"."User"("Email");

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_RoleID_fkey" FOREIGN KEY ("RoleID") REFERENCES "public"."Role"("RoleID") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ServiceRequest" ADD CONSTRAINT "ServiceRequest_UserID_fkey" FOREIGN KEY ("UserID") REFERENCES "public"."User"("UserID") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."AuditLog" ADD CONSTRAINT "AuditLog_UserID_fkey" FOREIGN KEY ("UserID") REFERENCES "public"."User"("UserID") ON DELETE RESTRICT ON UPDATE CASCADE;
