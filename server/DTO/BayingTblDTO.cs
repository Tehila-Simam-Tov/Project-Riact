using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public class BayingTblDTO
    {
        public int BayingId { get; set; }
        public int? CustId { get; set; }
        public DateTime? BayingDate { get; set; }
        public double? BayingPrice { get; set; }
    }
}
