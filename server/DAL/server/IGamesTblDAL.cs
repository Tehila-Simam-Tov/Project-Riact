using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.server
{
    public interface IGamesTblDAL
    {
        //שליפת כל הנתונים בטבלה
        public List<GamesTbl> GetAll();
        //הוספת רשומה
        public bool Add(GamesTbl g);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, GamesTbl g);
    }
}
