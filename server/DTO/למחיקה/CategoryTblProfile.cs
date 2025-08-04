using DAL.Models;
using AutoMapper;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class CategoryTblProfile:Profile
    {
        public CategoryTblProfile()
        {
            CreateMap<CategoryTbl, CategoryTblDTO>();
            CreateMap<CategoryTblDTO, CategoryTbl>();
        }
    }
}
