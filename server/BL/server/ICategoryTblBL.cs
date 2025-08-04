using DAL.Models;
using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BL.server
{
    public interface ICategoryTblBL
    {
        //שליפת כל הנתונים בטבלה
        public List<CategoryTblDTO> GetAll();
        //שליפת קטגוריה לפי קוד
        public CategoryTblDTO GetById(int id);
        //הוספת רשומה
        public bool Add(CategoryTblDTO c);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, CategoryTblDTO c);
       
    }
}
