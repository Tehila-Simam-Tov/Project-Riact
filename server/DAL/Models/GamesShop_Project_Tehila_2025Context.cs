using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;

namespace DAL.Models
{
    public partial class GamesShop_Project_Tehila_2025Context : DbContext
    {
        public GamesShop_Project_Tehila_2025Context()
        {
        }

        public GamesShop_Project_Tehila_2025Context(DbContextOptions<GamesShop_Project_Tehila_2025Context> options)
            : base(options)
        {
        }

        public virtual DbSet<BayingDetailsTbl> BayingDetailsTbls { get; set; } = null!;
        public virtual DbSet<BayingTbl> BayingTbls { get; set; } = null!;
        public virtual DbSet<CategoryTbl> CategoryTbls { get; set; } = null!;
        public virtual DbSet<CustemersTbl> CustemersTbls { get; set; } = null!;
        public virtual DbSet<GamesTbl> GamesTbls { get; set; } = null!;

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see http://go.microsoft.com/fwlink/?LinkId=723263.
                optionsBuilder.UseSqlServer("Server= DESKTOP-L9S4R74;Database=GamesShop_Project_Tehila_2025;Trusted_Connection=True;TrustServerCertificate=True;");
            }
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<BayingDetailsTbl>(entity =>
            {
                entity.HasKey(e => e.BayingDetailsId)
                    .HasName("PK__BayingDe__A14694FAFF730AE8");

                entity.ToTable("BayingDetailsTbl");

                entity.Property(e => e.BayingDetailsId).HasColumnName("BayingDetailsID");

                entity.Property(e => e.BayingId).HasColumnName("BayingID");

                entity.Property(e => e.GameId).HasColumnName("GameID");

                entity.HasOne(d => d.Baying)
                    .WithMany(p => p.BayingDetailsTbls)
                    .HasForeignKey(d => d.BayingId)
                    .HasConstraintName("FK__BayingDet__Bayin__412EB0B6");

                entity.HasOne(d => d.Game)
                    .WithMany(p => p.BayingDetailsTbls)
                    .HasForeignKey(d => d.GameId)
                    .HasConstraintName("FK__BayingDet__GameI__4222D4EF");
            });

            modelBuilder.Entity<BayingTbl>(entity =>
            {
                entity.HasKey(e => e.BayingId)
                    .HasName("PK__BayingTb__E1C5950C88AA0F6F");

                entity.ToTable("BayingTbl");

                entity.Property(e => e.BayingId).HasColumnName("BayingID");

                entity.Property(e => e.BayingDate).HasColumnType("date");

                entity.Property(e => e.CustId).HasColumnName("CustID");

                entity.HasOne(d => d.Cust)
                    .WithMany(p => p.BayingTbls)
                    .HasForeignKey(d => d.CustId)
                    .HasConstraintName("FK__BayingTbl__CustI__3E52440B");
            });

            modelBuilder.Entity<CategoryTbl>(entity =>
            {
                entity.HasKey(e => e.CategoryId)
                    .HasName("PK__Category__19093A2B8AB9065B");

                entity.ToTable("CategoryTbl");

                entity.Property(e => e.CategoryId).HasColumnName("CategoryID");

                entity.Property(e => e.CategoryName)
                    .HasMaxLength(25)
                    .IsUnicode(false);
            });

            modelBuilder.Entity<CustemersTbl>(entity =>
            {
                entity.HasKey(e => e.CustId)
                    .HasName("PK__Custemer__049E3A8975E26432");

                entity.ToTable("CustemersTbl");

                entity.Property(e => e.CustId).HasColumnName("CustID");

                entity.Property(e => e.CustCreditDetails)
                    .HasMaxLength(100)
                    .IsUnicode(false);

                entity.Property(e => e.CustName)
                    .HasMaxLength(25)
                    .IsUnicode(false);

                entity.Property(e => e.CustPass)
                    .HasMaxLength(10)
                    .IsUnicode(false);
            });

            modelBuilder.Entity<GamesTbl>(entity =>
            {
                entity.HasKey(e => e.GamesId)
                    .HasName("PK__GamesTbl__B4B95DFD160E1B58");

                entity.ToTable("GamesTbl");

                entity.Property(e => e.GamesId).HasColumnName("GamesID");

                entity.Property(e => e.CategoryId).HasColumnName("CategoryID");

                entity.Property(e => e.GamesImg)
                    .HasMaxLength(150)
                    .IsUnicode(false);

                entity.Property(e => e.GamesName)
                    .HasMaxLength(25)
                    .IsUnicode(false);

                entity.HasOne(d => d.Category)
                    .WithMany(p => p.GamesTbls)
                    .HasForeignKey(d => d.CategoryId)
                    .HasConstraintName("FK__GamesTbl__Catego__398D8EEE");
            });

            OnModelCreatingPartial(modelBuilder);
        }

        partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
    }
}
