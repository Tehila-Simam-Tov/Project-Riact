using System;
using System.Collections.Generic;

namespace DAL.Models
{
    public partial class CustemersTbl
    {
        public CustemersTbl()
        {
            BayingTbls = new HashSet<BayingTbl>();
        }

        public int CustId { get; set; }
        public string? CustName { get; set; }
        public string? CustPass { get; set; }
        public string? CustCreditDetails { get; set; }

        public virtual ICollection<BayingTbl> BayingTbls { get; set; }
    }
}
