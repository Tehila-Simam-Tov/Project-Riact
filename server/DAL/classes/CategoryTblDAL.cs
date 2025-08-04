using DAL.Models;
using DAL.server;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.classes
{
    public class CategoryTblDAL:ICategoryTblDAL
    {
        GamesShop_Project_Tehila_2025Context DB = new GamesShop_Project_Tehila_2025Context();
        public bool Add(CategoryTbl c)
        {
            try
            {
                DB.CategoryTbls.Add(c);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public List<CategoryTbl> GetAll()
        {
            return DB.CategoryTbls.ToList();
        }

        public bool Remove(int id)
        {
            try
            {
                CategoryTbl c = DB.CategoryTbls.FirstOrDefault(i => i.CategoryId == id);
                DB.CategoryTbls.Remove(c);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public bool Update(int id, CategoryTbl c)
        {
            try
            {
                //CategoryTbl c1 = DB.CategoryTbls.FirstOrDefault(i => i.CategoryId == id);
                //DB.Entry(c1).CurrentValues.SetValues(c);
                DB.CategoryTbls.FirstOrDefault(i => i.CategoryId == id).CategoryName=c.CategoryName;
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;

            }
        }
    }
}
