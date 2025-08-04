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
    public class BayingDetailsTblBL : IBayingDetailsBL
    {
        IMapper iMapper;
        IBayingDetailsTblDAL I;
        public BayingDetailsTblBL(IBayingDetailsTblDAL i)
        {
            I=i;
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<MyProfile>();
            });
            iMapper = config.CreateMapper();

        }
        public bool Add(BayingDetailsTblDTO b)
        {

            BayingDetailsTbl convertG = iMapper.Map<BayingDetailsTblDTO, BayingDetailsTbl>(b);
            return I.Add(convertG);
        }

        public List<BayingDetailsTblDTO> GetAll()
        {

            return iMapper.Map<List<BayingDetailsTbl>, List<BayingDetailsTblDTO>>(I.GetAll());

        }
        public List<BayingDetailsTblDTO> GetById(int id)
        {
            List<BayingDetailsTbl> all = iMapper.Map<List<BayingDetailsTblDTO>, List<BayingDetailsTbl>>(GetAll());

            List<BayingDetailsTbl> listCust = new List<BayingDetailsTbl>();
            foreach (var item in all)
            {
                if (item.BayingId==id)
                {
                    listCust.Add(item);
                }

            }
            return iMapper.Map<List<BayingDetailsTbl>, List<BayingDetailsTblDTO>>(listCust);
        }

            public bool Remove(int id)
        {
            return I.Remove(id);
        }

        public bool Update(int id, BayingDetailsTblDTO b)

        {
            BayingDetailsTbl convertG = iMapper.Map<BayingDetailsTblDTO, BayingDetailsTbl>(b);
            return I.Update(id, convertG);
        }
        //ביצוע קנייה
        public bool saveBuying(int id, List<ShopingCargeDTO> buyDetails)
        {
            try
            {
                
              
                for (int j = 0; j<buyDetails.Count; j++)
                {
                    BayingDetailsTbl bd = new();
                    bd.BayingId = id;
                    bd.BayingDetailsAmount=buyDetails[j].BayingDetailsAmount;
                    bd.GameId= buyDetails[j].GamesId;
                    //BayingDetailsTbl bdG = iMapper.Map<BayingDetailsTblDTO, BayingDetailsTbl>(bd);
                    I.Add(bd);
                }
                return true;
            }
            catch
            {
                return false;
            }
        }

    }
}
