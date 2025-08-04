using DAL.Models;
using DAL.server;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.classes
{
    public class BayingTblDAL:IBayingTblDAL
    {
        GamesShop_Project_Tehila_2025Context DB = new GamesShop_Project_Tehila_2025Context();
        public bool Add(BayingTbl b)
        {
            try
            {
                DB.BayingTbls.Add(b);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public List<BayingTbl> GetAll()
        {
            return DB.BayingTbls.ToList();
        }

        public bool Remove(int id)
        {
            try
            {
                BayingTbl b = DB.BayingTbls.FirstOrDefault(i => i.BayingId == id);
                DB.BayingTbls.Remove(b);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public bool Update(int id, BayingTbl b)
        {
            try
            {
                BayingTbl b1 = DB.BayingTbls.FirstOrDefault(i => i.BayingId == id);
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
