using DAL.Models;
using DAL.server;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.classes
{
    public class GamesTblDAL : IGamesTblDAL
    {
        GamesShop_Project_Tehila_2025Context DB=new GamesShop_Project_Tehila_2025Context();
        public bool Add(GamesTbl g)
        {
            try { 
                DB.GamesTbls.Add(g);
                DB.SaveChanges();
                return true;
            }
            catch {
                return false; 
            }
        }

        public List<GamesTbl> GetAll()
        {
            return DB.GamesTbls.ToList();
        }

        public bool Remove(int id)
        {
            try
            {
                GamesTbl g = DB.GamesTbls.FirstOrDefault(i => i.GamesId == id);
                DB.GamesTbls.Remove(g);
                DB.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }

        public bool Update(int id, GamesTbl g)
        {
            try
            {
                GamesTbl g1 = DB.GamesTbls.FirstOrDefault(i => i.GamesId == id);
                //DB.Entry(g1).CurrentValues.SetValues(g);

                DB.GamesTbls.FirstOrDefault(i => i.GamesId == id).GamesName=g.GamesName;
                DB.GamesTbls.FirstOrDefault(i => i.GamesId == id).GamesImg=g.GamesImg;
                DB.GamesTbls.FirstOrDefault(i => i.GamesId == id).GamesAmount=g.GamesAmount;
                DB.GamesTbls.FirstOrDefault(i => i.GamesId == id).GamesPrice=g.GamesPrice;
                DB.GamesTbls.FirstOrDefault(i => i.GamesId == id).CategoryId=g.CategoryId;  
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
