using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Spaza_Tech_Management.Migrations
{
    /// <inheritdoc />
    public partial class FixSeedData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    UserID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Email = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Role = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    DateCreated = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.UserID);
                });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "ProductID",
                keyValue: 1,
                columns: new[] { "DateAdded", "ExpiryDate" },
                values: new object[] { new DateTime(2025, 10, 15, 15, 14, 20, 759, DateTimeKind.Utc).AddTicks(4923), new DateTime(2025, 10, 20, 17, 14, 20, 760, DateTimeKind.Local).AddTicks(717) });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "ProductID",
                keyValue: 2,
                columns: new[] { "DateAdded", "ExpiryDate" },
                values: new object[] { new DateTime(2025, 10, 15, 15, 14, 20, 762, DateTimeKind.Utc).AddTicks(5053), new DateTime(2025, 10, 25, 17, 14, 20, 762, DateTimeKind.Local).AddTicks(5069) });

            migrationBuilder.CreateIndex(
                name: "IX_Users_Email",
                table: "Users",
                column: "Email",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Users");

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "ProductID",
                keyValue: 1,
                columns: new[] { "DateAdded", "ExpiryDate" },
                values: new object[] { new DateTime(2025, 10, 13, 0, 30, 33, 709, DateTimeKind.Utc).AddTicks(1586), new DateTime(2025, 10, 18, 2, 30, 33, 709, DateTimeKind.Local).AddTicks(3887) });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "ProductID",
                keyValue: 2,
                columns: new[] { "DateAdded", "ExpiryDate" },
                values: new object[] { new DateTime(2025, 10, 13, 0, 30, 33, 715, DateTimeKind.Utc).AddTicks(1592), new DateTime(2025, 10, 23, 2, 30, 33, 715, DateTimeKind.Local).AddTicks(1610) });
        }
    }
}
