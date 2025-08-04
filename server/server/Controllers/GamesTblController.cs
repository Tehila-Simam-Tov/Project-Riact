using BL.server;
using DAL.Models;
using DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GamesTblController : ControllerBase
    {
        IGamesTblBL I;
        public GamesTblController(IGamesTblBL i)
        {
            I = i;
        }
        //שליפת כל הרשומות
        [HttpGet("GetAllGames")]
        public List<GamesTblDTO > GetAllGames()
        {
            return I.GetAll();
        }
        //שליפת הרשומה ע"י ID
        [HttpGet("GetGameById")]
        public GamesTblDTO GetGameById(int id)
        {
            return I.GetById(id);
        }
        //שליפת משחקים לפי קטגוריה
        [HttpGet("GetGameByCategory")]

        public List<GamesTblDTO> GetGameByCategory(int categoryId)
        {
            return I.GetByCategory(categoryId);
        }
        //הוספת רשומה
        [HttpPut("AddGame")]
        public bool AddGame(GamesTblDTO g)
        {
            return I.Add(g);
        }
        //עדכון רשומה לפי ID
        [HttpPost("UpdateGame/{id}")]
        public bool UpdateGame(int id, GamesTblDTO g)
        {
            return I.Update(id, g);
        }

        //מחיקת רשומה
        [HttpDelete("RemoveGame")]
        public bool RemoveGame(int id)
        {
            return I.Remove(id);    
        }
        //עדכון מלאי
        [HttpPost("UpdateAmount")]
        public bool UpdateAmount(List<ShopingCargeDTO> carte)
        {
            return I.UpdateAmount(carte);
        }
    }
}
