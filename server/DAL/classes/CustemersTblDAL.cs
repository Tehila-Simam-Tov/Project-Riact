using DAL.Models;
using DAL.server;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.classes
{
    public class CustemersTblDAL:ICustemersTblDAL
    {
        GamesShop_Project_Tehila_2025Context DB = new GamesShop_Project_Tehila_2025Context();
        public bool Add(CustemersTbl c)
        {
            try
            {
                DB.CustemersTbls.Add(c);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public List<CustemersTbl> GetAll()
        {
            return DB.CustemersTbls.ToList();
        }

        public bool Remove(int id)
        {
            try
            {
                CustemersTbl c = DB.CustemersTbls.FirstOrDefault(i => i.CustId == id);
                DB.CustemersTbls.Remove(c);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public bool Update(int id, CustemersTbl c)
        {
            try
            {
                CustemersTbl c1 = DB.CustemersTbls.FirstOrDefault(i => i.CustId == id);
                DB.Entry(c1).CurrentValues.SetValues(c);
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
