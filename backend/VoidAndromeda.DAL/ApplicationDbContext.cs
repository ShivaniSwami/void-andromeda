using Microsoft.EntityFrameworkCore;
using VoidAndromeda.Core.Models;

namespace VoidAndromeda.DAL;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Product> Products { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configure Product entity
        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Description).HasMaxLength(2000);
            entity.Property(e => e.Price).HasPrecision(18, 2);
            entity.Property(e => e.Category).HasMaxLength(100);
            entity.Property(e => e.ImageUrl).HasMaxLength(500);
            
            entity.HasIndex(e => e.Category);
            entity.HasIndex(e => e.Name);
        });

        // Seed some initial data
        modelBuilder.Entity<Product>().HasData(
            new Product
            {
                Id = 1,
                Name = "Wireless Bluetooth Headphones",
                Description = "Premium noise-cancelling wireless headphones with 30-hour battery life",
                Price = 149.99m,
                StockQuantity = 50,
                Category = "Electronics",
                ImageUrl = "/images/headphones.jpg",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                IsActive = true
            },
            new Product
            {
                Id = 2,
                Name = "Mechanical Gaming Keyboard",
                Description = "RGB backlit mechanical keyboard with Cherry MX switches",
                Price = 89.99m,
                StockQuantity = 75,
                Category = "Electronics",
                ImageUrl = "/images/keyboard.jpg",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                IsActive = true
            },
            new Product
            {
                Id = 3,
                Name = "Ergonomic Office Chair",
                Description = "Adjustable lumbar support office chair with breathable mesh",
                Price = 299.99m,
                StockQuantity = 25,
                Category = "Furniture",
                ImageUrl = "/images/chair.jpg",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                IsActive = true
            }
        );
    }
}
