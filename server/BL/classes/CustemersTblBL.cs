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
    public class CustemersTblBL:ICustemersTblBL
    {
        ICustemersTblDAL I;
        IMapper iMapper;
        public CustemersTblBL(ICustemersTblDAL I) {
        this.I = I;
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<MyProfile>();
            });
            iMapper = config.CreateMapper();
        }
        public List<CustemersTblDTO> GetAll() {
            return iMapper.Map<List<CustemersTbl>,List<CustemersTblDTO>>(I.GetAll());
        }
        public bool Add(CustemersTblDTO c)
        {
            CustemersTbl c1=iMapper.Map<CustemersTblDTO, CustemersTbl>(c);
            return I.Add(c1);
        }
        public bool Remove(int id)
        {
            return I.Remove(id);
            
        }
        public bool Update(int id,CustemersTblDTO c)
        {
            CustemersTbl c1= iMapper.Map<CustemersTblDTO, CustemersTbl>(c);
            return I.Update(id,c1 );
        }
        public bool FindCustemer(string CustPass, string CustName) {
            List<CustemersTbl> all=I.GetAll();
            CustemersTbl? c=all.FirstOrDefault(x=>x.CustPass==CustPass);
          if(c!=null && c.CustName==CustName)
          
               return true;
            return false;

        }
    }
}
