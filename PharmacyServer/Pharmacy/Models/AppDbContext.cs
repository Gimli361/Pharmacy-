using Microsoft.EntityFrameworkCore;
using  Pharmacy.models;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<Drug> Drugs { get; set; }
    public DbSet<DRUGBARCODE> DRUGBARCODE { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        
        modelBuilder.Entity<Drug>()
            .HasMany(d => d.Barcodes)
            .WithOne(b => b.Drug)
            .HasForeignKey(b => b.DrugId);
    }
}