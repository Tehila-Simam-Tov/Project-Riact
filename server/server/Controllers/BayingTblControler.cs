using BL.server;
using DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BayingTblControler : ControllerBase
    {
        IBayingTblBL I;
        public BayingTblControler(IBayingTblBL I)
        {
            this.I = I;
        }
        [HttpGet("GetAllBaying")]
        public List<BayingTblDTO> GetAllBaying()
        {
            return I.GetAll();
        }
        [HttpPut("AddBaying")]
        public bool AddBaying(BayingTblDTO b)
        {
            return I.Add(b);
        }
        [HttpPost("UpdateBaying")]
        public bool UpdateBaying(int id,BayingTblDTO b) {
        return I.Update(id,b);
        }
        [HttpDelete("DeleteBaying")]
        public bool DeleteBaying(int id)
        {
            return I.Remove(id);
        }
        [HttpPut("SaveBuying/{Custid}")]
        public int saveBuying(int Custid, int sum)
        {
            return I.saveBuying(Custid, sum);  
        }
    }
}
