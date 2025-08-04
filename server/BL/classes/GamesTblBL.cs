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
    public class GamesTblBL : IGamesTblBL
    {
        IMapper iMapper;
        IGamesTblDAL I;
        public GamesTblBL(IGamesTblDAL i)
        {
            I = i;
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<MyProfile>();
            });
            iMapper = config.CreateMapper();
        }

        public bool Add(GamesTblDTO g)
        {
            //ItemsTable itemtoadd = iMapper.Map<ItemDTO, ItemsTable>(item);
            GamesTbl convertG=iMapper.Map<GamesTblDTO, GamesTbl>(g);
            return I.Add(convertG);
        }

        public List<GamesTblDTO> GetAll()
        {
              return iMapper.Map<List<GamesTbl>, List<GamesTblDTO>>(I.GetAll());
           
        }

        public List<GamesTblDTO> GetByCategory(int categoryId)
        {
            List<GamesTblDTO> gamesTbls= iMapper.Map<List<GamesTbl>, List<GamesTblDTO>>(I.GetAll());
            List<GamesTblDTO> GamesCategory=new List<GamesTblDTO>();    
            //List<GamesTbl> gamesTbls = I.GetAll();
            //List < GamesTbl > GamesCategory = new List<GamesTbl>();  
            foreach (GamesTblDTO game in gamesTbls)
            {   if(game.CategoryId== categoryId)
                    GamesCategory.Append(game);    
            }
            return GamesCategory;
           
        }

        public GamesTblDTO GetById(int id)
        {
            List<GamesTblDTO> gamesTbls = iMapper.Map<List<GamesTbl>, List<GamesTblDTO>>(I.GetAll());
            GamesTblDTO g= gamesTbls.FirstOrDefault(i => i.GamesId == id);
            //List<GamesTbl> gamesTbls = I.GetAll();
            //GamesTbl g = gamesTbls.FirstOrDefault(i => i.GamesId == id);
            return g;
        }

        public bool Remove(int id)
        {
            return I.Remove(id);
        }

        public bool Update(int id, GamesTblDTO g)

        {
            GamesTbl convertG = iMapper.Map<GamesTblDTO, GamesTbl>(g);
            return I.Update(id, convertG); 
        }
        //עדכון מלאי
        public bool UpdateAmount(List<ShopingCargeDTO> carte)

        {
            try
            {
               
                foreach (var i in carte)
                {
                    GamesTbl //g = new GamesTbl();
                    g =iMapper.Map<GamesTblDTO, GamesTbl>(GetById(i.GamesId));
                    if (g.GamesAmount-i.BayingDetailsAmount >= 0) {
                       
                        g.GamesAmount=g.GamesAmount-i.BayingDetailsAmount;
                        I.Update(i.GamesId, g);

                    }
                }
                return true;
            }
            catch { return false; }
            
        }
    }
}
