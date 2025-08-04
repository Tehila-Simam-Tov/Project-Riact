using BL.server;
using DAL.Models;
using DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BayingDetailsTblControler : ControllerBase
    {
        IBayingDetailsBL I;
        public BayingDetailsTblControler(IBayingDetailsBL I) {
        this.I = I;
        }
        [HttpGet("GetAllBayingDetails")]
        public List<BayingDetailsTblDTO> GetAllBayingDetails() {
            return I.GetAll();
        }
        [HttpPut("AddBayingDetails")]
        public bool AddBayingDetails(BayingDetailsTblDTO b) {
            return I.Add(b);
        }
        [HttpPost("UpdateBayingDetails")]
        public bool UpdateBayingDetails(int id, BayingDetailsTblDTO b)
        {
            return I.Update(id, b);
        }
        [HttpDelete("DeleteBayingDetails")]
        public bool DeleteBayingDetails(int id)
        {
            return I.Remove(id);
        }
        [HttpPut("saveBuying/{id}")]
        public bool saveBuying(int id, List<ShopingCargeDTO> buyDetails)
        {
            return I.saveBuying(id, buyDetails);  
        }
    }
}
