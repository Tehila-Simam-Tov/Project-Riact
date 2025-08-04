using BL.server;
using DTO;
using Microsoft.AspNetCore.Mvc;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoryTblControler : ControllerBase
    {
        ICategoryTblBL I;
        public CategoryTblControler(ICategoryTblBL I)
        {
            this.I = I;
        }
        [HttpGet("GetCategoryTbl")]
        public List<CategoryTblDTO> GetCategoryTbl()
        {
            return I.GetAll();
        }
        [HttpGet("GetCategoryTblById")]
        public CategoryTblDTO GetCategoryTblById(int id)
        {
            return I.GetById(id);
        }
        [HttpPut("AddCategoryTbl")]
        public bool AddCategoryTbl(CategoryTblDTO categoryTbl)
        {
            return I.Add(categoryTbl);
        }
        [HttpPost("UpdateCategoryTbl/{id}")]
        public bool UpdateCategoryTbl(int id,CategoryTblDTO categoryTbl)
        {
            return I.Update(id,categoryTbl);            
        }
        [HttpDelete("DeleteCategoryTbl")]
        public bool DeleteCategoryTbl(int id)
        {
            return I.Remove(id);
        }
    }
}
