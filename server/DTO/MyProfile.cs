using AutoMapper;
using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class MyProfile:Profile
    {
        public MyProfile()
        {
            CreateMap<BayingDetailsTbl, BayingDetailsTblDTO>();
            CreateMap<BayingDetailsTblDTO, BayingDetailsTbl>();

            CreateMap<BayingDetailsTbl, BayingDetailsTblDTO>()
                .ForMember(x => x.GamesName, y => y.MapFrom(v => v.Game.GamesName))
                .ForMember(m => m.GamesPrice, p => p.MapFrom(g => g.Game.GamesPrice))
                .ForMember(l => l.GamesImg, t => t.MapFrom(a => a.Game.GamesImg));

            CreateMap<BayingDetailsTblDTO, BayingDetailsTbl>();

            CreateMap<CategoryTbl, CategoryTblDTO>();
            CreateMap<CategoryTblDTO, CategoryTbl>();

            CreateMap<CustemersTbl, CustemersTblDTO>();
            CreateMap<CustemersTblDTO, CustemersTbl>();

            CreateMap<GamesTbl, GamesTblDTO>();
            CreateMap<GamesTblDTO, GamesTbl>();

        }
    }
}
