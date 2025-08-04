using AutoMapper;
using BL.server;
using DAL.Models;
using DAL.server;
using DTO;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BL.classes
{
    public class BayingTblBL:IBayingTblBL
    {
        IMapper iMapper;
        IBayingTblDAL I;
        public BayingTblBL(IBayingTblDAL i)
        {
            I=i;
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<MyProfile>();
            });
            iMapper = config.CreateMapper();

        }
        public bool Add(BayingTblDTO b)
        {
            
            BayingTbl convertG = iMapper.Map<BayingTblDTO, BayingTbl>(b);
            return I.Add(convertG);
        }

        public List<BayingTblDTO> GetAll()
        {
             
            return iMapper.Map<List<BayingTbl>, List<BayingTblDTO>>(I.GetAll());
           
        }

       
        public bool Remove(int id)
        {
            return I.Remove(id);
        }

        public bool Update(int id, BayingTblDTO b)

        {
            BayingTbl convertG = iMapper.Map<BayingTblDTO, BayingTbl>(b);
            return I.Update(id, convertG);
        }
        //ביצוע קנייה
        public int saveBuying(int Custid, int sum)
        {
            BayingTbl s = new();
            s.BayingDate=DateTime.Today;
            s.CustId=Custid;
            s.BayingPrice=sum;
            I.Add(s);
            //BayingTbl temp = new BayingTbl();
            //temp.CustId=Custid;
            //temp.BayingPrice=ShopingCarge.BayingPrice;
            //temp.BayingDate=DateTime.Now;
            //I.Add(temp);
            //איך מחזירים את הקוד קנייה של השורה האחרונה? הוא אוטומטי!?
            return s.BayingId;
            
          
        }
    }
}
