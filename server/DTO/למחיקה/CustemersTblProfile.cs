using AutoMapper;
using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class CustemersTblProfile: Profile
    {
        public CustemersTblProfile()
        {
            CreateMap<CustemersTbl,CustemersTblDTO>();
            CreateMap<CustemersTblDTO, CustemersTbl>();
        }
    }
}
