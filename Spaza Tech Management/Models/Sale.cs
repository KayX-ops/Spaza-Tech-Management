using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SpazaTech.Models
{
    public class Sale
    {
        [Key]
        public int SaleID { get; set; }

        [Required]
        [ForeignKey("Product")]
        public int ProductID { get; set; }

        [Required]
        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }

        public DateTime SaleDate { get; set; } = DateTime.UtcNow;

        [Range(0.01, double.MaxValue)]
        public decimal TotalAmount { get; set; }

        // Navigation property
        public virtual Product Product { get; set; } = null!;
    }
}