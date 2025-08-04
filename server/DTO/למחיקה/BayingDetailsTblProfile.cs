using AutoMapper;
using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class BayingDetailsTblProfile:Profile
    {
        public BayingDetailsTblProfile() { 
            CreateMap<BayingDetailsTbl,BayingDetailsTblDTO>();
            CreateMap<BayingDetailsTblDTO, BayingDetailsTbl>();
        }
    }
}
