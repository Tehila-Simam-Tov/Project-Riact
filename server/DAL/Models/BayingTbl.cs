using System;
using System.Collections.Generic;

namespace DAL.Models
{
    public partial class BayingTbl
    {
        public BayingTbl()
        {
            BayingDetailsTbls = new HashSet<BayingDetailsTbl>();
        }

        public int BayingId { get; set; }
        public int? CustId { get; set; }
        public DateTime? BayingDate { get; set; }
        public double? BayingPrice { get; set; }

        public virtual CustemersTbl? Cust { get; set; }
        public virtual ICollection<BayingDetailsTbl> BayingDetailsTbls { get; set; }
    }
}
