using DAL.Models;
using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BL.server
{
    public interface IGamesTblBL
    {
        //שליפת כל הנתונים בטבלה
        public List<GamesTblDTO> GetAll();
        //שליפת משחק לפי קוד
        public GamesTblDTO GetById(int id);    
        //הוספת רשומה
        public bool Add(GamesTblDTO g);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, GamesTblDTO g);
        //שליפת משחקים לפי קטגוריה
        public List<GamesTblDTO> GetByCategory(int categoryId);
        //עדכון מלאי
        public bool UpdateAmount(List<ShopingCargeDTO> carte);
    }
}
