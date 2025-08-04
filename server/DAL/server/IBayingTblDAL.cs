using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.server
{
    public interface IBayingTblDAL
    {
        //שליפת כל הנתונים בטבלה
        public List<BayingTbl> GetAll();
        //הוספת רשומה
        public bool Add(BayingTbl b);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, BayingTbl b);
    }
}
