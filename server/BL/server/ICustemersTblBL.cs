using DAL.Models;
using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BL.server
{
    public interface ICustemersTblBL
    {
        //שליפת כל הנתונים בטבלה
        public List<CustemersTblDTO> GetAll();
       
        //הוספת רשומה
        public bool Add(CustemersTblDTO c);
        //מחיקת רשומה
        public bool Remove(int id);
        //עדכון רשומה לפי ID
        public bool Update(int id, CustemersTblDTO c);
       
        //בדיקה אם הלוקח נמצא ע"י שם וסיסמא
        public bool FindCustemer(string CustPass, string CustName);    
    }
}

