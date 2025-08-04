using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BL.server
{
    public interface IBayingTblBL
    {
        //שליפת כל הנתונים בטבלה
        public List<BayingTblDTO> GetAll();
        
        //הוספת רשומה
        public bool Add(BayingTblDTO b);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, BayingTblDTO b);
        //ביצוע קנייה
        public int saveBuying(int Custid, int sum);


    }
}
