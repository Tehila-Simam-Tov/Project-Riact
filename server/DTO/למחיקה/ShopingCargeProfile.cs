using AutoMapper;
using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class ShopingCargeProfile:Profile
    {
        
        public ShopingCargeProfile()
        {
            CreateMap<GamesTbl, GamesTblDTO>();
            CreateMap<GamesTblDTO, GamesTbl>();
            CreateMap<BayingDetailsTbl, BayingDetailsTblDTO>();
            CreateMap<BayingDetailsTblDTO, BayingDetailsTbl>();
            CreateMap<BayingTbl, BayingTblDTO>();
            CreateMap<BayingTblDTO, BayingTbl>();
        }
    }
}
