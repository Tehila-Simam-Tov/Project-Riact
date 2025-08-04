using DAL.classes;
using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DAL.server
{
    public interface ICategoryTblDAL
    {
        //שליפת כל הנתונים בטבלה
        public List<CategoryTbl> GetAll();
        
        //הוספת רשומה
        public bool Add(CategoryTbl c);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, CategoryTbl c);
        
    }
}
