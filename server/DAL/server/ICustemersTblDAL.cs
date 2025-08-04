using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.server
{
    public interface ICustemersTblDAL
    {
        //שליפת כל הנתונים בטבלה
        public List<CustemersTbl> GetAll();
        //הוספת רשומה
        public bool Add(CustemersTbl c);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, CustemersTbl c);
    }
}
