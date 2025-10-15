
using System.ComponentModel.DataAnnotations;

namespace SpazaTech.Models
{
    public class User
    {
        [Key]
        public int UserID { get; set; }

        [Required(ErrorMessage = "Name is required")]
        [MaxLength(100, ErrorMessage = "Name cannot exceed 100 characters")]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Invalid email address format")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Role is required")]
        [MaxLength(50)]
        public string Role { get; set; } = string.Empty; 

        public DateTime DateCreated { get; set; } = DateTime.UtcNow;
    }
}