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
    public class CategoryTblBL:ICategoryTblBL
    {
        IMapper iMapper;
        ICategoryTblDAL I;
        public CategoryTblBL(ICategoryTblDAL i)
        {
            I = i;
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<MyProfile>();
            });
            iMapper = config.CreateMapper();

        }
        public bool Add(CategoryTblDTO c)
        {
            CategoryTbl c1 = iMapper.Map<CategoryTblDTO, CategoryTbl>(c);
            return I.Add(c1);
        }

        public List<CategoryTblDTO> GetAll()
        {
            
            return iMapper.Map<List<CategoryTbl>, List<CategoryTblDTO>>(I.GetAll());
            
        }

       
        public CategoryTblDTO GetById(int id)
        {
            List<CategoryTbl> categoryTbl =I.GetAll();
            CategoryTbl c = categoryTbl.FirstOrDefault(i => i.CategoryId == id);
            return iMapper.Map<CategoryTbl, CategoryTblDTO>(c);
        }

        public bool Remove(int id)
        {
            return I.Remove(id);
        }

        public bool Update(int id, CategoryTblDTO c)

        {
            CategoryTbl c1=iMapper.Map<CategoryTblDTO, CategoryTbl>(c);
            return I.Update(id, c1);
        }
    }
}
