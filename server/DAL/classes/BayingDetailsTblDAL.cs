using DAL.Models;
using DAL.server;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.classes
{
    public class BayingDetailsTblDAL:IBayingDetailsTblDAL
    {
        GamesShop_Project_Tehila_2025Context DB = new GamesShop_Project_Tehila_2025Context();
        public bool Add(BayingDetailsTbl b)
        {
            try
            {
                DB.BayingDetailsTbls.Add(b);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public List<BayingDetailsTbl> GetAll()
        {
            return DB.BayingDetailsTbls.Include(j => j.Game).ToList();
        }

        public bool Remove(int id)
        {
            try
            {
                BayingDetailsTbl b = DB.BayingDetailsTbls.FirstOrDefault(i => i.BayingId == id);
                DB.BayingDetailsTbls.Remove(b);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public bool Update(int id, BayingDetailsTbl b)
        {
            try
            {
                BayingDetailsTbl b1 = DB.BayingDetailsTbls.FirstOrDefault(i => i.BayingId == id);
                DB.Entry(b1).CurrentValues.SetValues(b);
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
