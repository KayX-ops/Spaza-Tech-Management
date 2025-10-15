using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Spaza_Tech_Management.Migrations
{
    /// <inheritdoc />
    public partial class FixedSeedData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "ProductID",
                keyValue: 1,
                columns: new[] { "DateAdded", "ExpiryDate" },
                values: new object[] { new DateTime(2025, 10, 15, 15, 18, 18, 698, DateTimeKind.Utc).AddTicks(337), new DateTime(2025, 10, 20, 0, 0, 0, 0, DateTimeKind.Unspecified) });

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "ProductID",
                keyValue: 2,
                columns: new[] { "DateAdded", "ExpiryDate" },
                values: new object[] { new DateTime(2025, 10, 15, 15, 18, 18, 698, DateTimeKind.Utc).AddTicks(9538), new DateTime(2025, 10, 25, 0, 0, 0, 0, DateTimeKind.Unspecified) });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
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
        }
    }
}
