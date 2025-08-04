using BL.server;
using DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustemersTblControler : ControllerBase
    {
        ICustemersTblBL I;
        public CustemersTblControler(ICustemersTblBL I) { 
            this.I = I; 
        }
        [HttpGet("GetAllCustemers")]
        public List<CustemersTblDTO> GetAllCustemers()
        {
            return I.GetAll();
        }
        [HttpGet("FindCustemer")]
        public bool GetCustemers(string custPass, string CustName)
        {
            return I.FindCustemer(custPass, CustName);
        }
        [HttpPut("AddCustemer")]
        public bool AddCustemer(CustemersTblDTO c)
        {
            return I.Add(c);
        }
        [HttpPost("UpdateCustemer")]
        public bool UpdateCustemer(int id, CustemersTblDTO c)
        {
            return I.Update(id,c);
        }
        [HttpDelete("DeleteCustemer")]
        public bool DeleteCustemer(int id)
        {
            return I.Remove(id);
        }
        
        
    }
}
