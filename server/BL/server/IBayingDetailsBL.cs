using AutoMapper;
using DAL.Models;
using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BL.server
{
    public interface IBayingDetailsBL
    {
        //שליפת כל הנתונים בטבלה
        public List<BayingDetailsTblDTO> GetAll();
        public List<BayingDetailsTblDTO> GetById(int id);

        //הוספת רשומה
        public bool Add(BayingDetailsTblDTO b);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, BayingDetailsTblDTO b);
        //ביצוע קנייה
        public bool saveBuying(int id, List<ShopingCargeDTO> buyDetails);
    }
}
