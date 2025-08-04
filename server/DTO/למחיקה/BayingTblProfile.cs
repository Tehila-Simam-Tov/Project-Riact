using AutoMapper;
using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class BayingTblProfile:Profile
    {
        public BayingTblProfile()
        {
            CreateMap<BayingTbl,BayingTblDTO>();
            CreateMap<BayingTblDTO, BayingTbl>();
        }
    }
}
