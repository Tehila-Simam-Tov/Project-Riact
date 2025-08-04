//using Microsoft.EntityFrameworkCore;
//using server.Models;
//using BL.classes;
//using BL.server;
//using DAL.classes;
//using DAL.Models;
using BL.classes;
using BL.server;
using DAL.classes;
using DAL.Models;
using DAL.server;
using Microsoft.EntityFrameworkCore;
namespace server
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();
            builder.Services.AddScoped<IGamesTblDAL, GamesTblDAL>();
            builder.Services.AddScoped<IGamesTblBL, GamesTblBL>();
            builder.Services.AddScoped<ICategoryTblDAL, CategoryTblDAL>();
            builder.Services.AddScoped<ICategoryTblBL, CategoryTblBL>();
            builder.Services.AddScoped<ICustemersTblDAL, CustemersTblDAL>();
            builder.Services.AddScoped<ICustemersTblBL, CustemersTblBL>();
            builder.Services.AddScoped<IBayingTblDAL, BayingTblDAL>();
            builder.Services.AddScoped<IBayingTblBL, BayingTblBL>();
            builder.Services.AddScoped<IBayingDetailsTblDAL, BayingDetailsTblDAL>();
            builder.Services.AddScoped<IBayingDetailsBL, BayingDetailsTblBL>();
            builder.Services.AddDbContext<GamesShop_Project_Tehila_2025Context>
                (options => options.UseSqlServer("Data Source = DESKTOP-L9S4R74;" +
                " Initial Catalog = GamesShop_Project_Tehila_2025Context; " +
                "Integrated Security = True; MultipleActiveResultSets = True; Application Name = EntityFramework"));

            var app = builder.Build();
            app.UseStaticFiles();
            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                //הרשאות
                app.UseCors(builder => builder.AllowAnyHeader().AllowAnyMethod().AllowAnyOrigin());
                app.UseSwagger();
                app.UseSwaggerUI();
            }
           
            app.UseHttpsRedirection();

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}