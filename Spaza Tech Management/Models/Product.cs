
using System.ComponentModel.DataAnnotations;

namespace SpazaTech.Models
{
    public class Product
    {
        [Key]
        public int ProductID { get; set; }

        [Required(ErrorMessage = "Product name is required")]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Product code is required")]
        [MaxLength(20)]
        public string Code { get; set; } = string.Empty;

        [Required]
        [Range(0, int.MaxValue)]
        public int Quantity { get; set; }

        [Required]
        public DateTime ExpiryDate { get; set; }

        [Required]
        [MaxLength(100)]
        public string Supplier { get; set; } = string.Empty;

        [Range(0.01, double.MaxValue)]
        public decimal Price { get; set; }

        public DateTime DateAdded { get; set; } = DateTime.UtcNow;

        // Navigation property for sales
        [System.Text.Json.Serialization.JsonIgnore]
        public virtual ICollection<Sale> Sales { get; set; } = new List<Sale>();
    }
}