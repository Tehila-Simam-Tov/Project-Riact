using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.server
{
    public interface IBayingDetailsTblDAL
    {
        //שליפת כל הנתונים בטבלה
        public List<BayingDetailsTbl> GetAll();
        //הוספת רשומה
        public bool Add(BayingDetailsTbl b);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, BayingDetailsTbl b);
    }
}
