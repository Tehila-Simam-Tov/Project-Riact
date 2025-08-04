using AutoMapper;
using DAL.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class GamesTblProfile: Profile
    {
        public GamesTblProfile()
        {
            CreateMap<GamesTbl, GamesTblDTO>();
            CreateMap<GamesTblDTO, GamesTbl>();
        }
    }
}
