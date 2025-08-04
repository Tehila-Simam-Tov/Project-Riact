using System;
using System.Collections.Generic;

namespace DAL.Models
{
    public partial class GamesTbl
    {
        public GamesTbl()
        {
            BayingDetailsTbls = new HashSet<BayingDetailsTbl>();
        }

        public int GamesId { get; set; }
        public string? GamesName { get; set; }
        public int? CategoryId { get; set; }
        public double? GamesPrice { get; set; }
        public string? GamesImg { get; set; }
        public int? GamesAmount { get; set; }

        public virtual CategoryTbl? Category { get; set; }
        public virtual ICollection<BayingDetailsTbl> BayingDetailsTbls { get; set; }
    }
}
