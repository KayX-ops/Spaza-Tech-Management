using Microsoft.EntityFrameworkCore;
using SpazaTech.Models;

namespace SpazaTech.Data
{
    public class SpazaDbContext : DbContext
    {
        public SpazaDbContext(DbContextOptions<SpazaDbContext> options) : base(options)
        {
        }

        public DbSet<Product> Products { get; set; }
        public DbSet<Sale> Sales { get; set; }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Make Product Code unique
            modelBuilder.Entity<Product>()
                .HasIndex(p => p.Code)
                .IsUnique();

            // Seed some initial data
            modelBuilder.Entity<Product>().HasData(
                new Product
                {
                    ProductID = 1,
                    DateAdded = new DateTime(2025, 10, 15, 15, 18, 18, 698, DateTimeKind.Utc).AddTicks(337),
                    Name = "White Bread",
                    Code = "BRD001",
                    Quantity = 50,
                    Price = 18.99m,
                    ExpiryDate = new DateTime(2025, 10, 20),
                    Supplier = "Premier Foods"
                },
                new Product
                {
                    ProductID = 2,
                    DateAdded = new DateTime(2025, 10, 15, 15, 18, 18, 698, DateTimeKind.Utc).AddTicks(9538),
                    Name = "Milk 1L",
                    Code = "MLK002",
                    Quantity = 30,
                    Price = 15.50m,
                    ExpiryDate = new DateTime(2025, 10, 25),
                    Supplier = "Clover"

                }


            );
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasIndex(u => u.Email).IsUnique(); // Makes email unique
                entity.Property(u => u.Name).IsRequired().HasMaxLength(100);
                entity.Property(u => u.Email).IsRequired();
                entity.Property(u => u.Role).IsRequired().HasMaxLength(50);
            });
        }
    }
}