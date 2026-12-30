
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SpazaTech.Data;
using SpazaTech.Models;

namespace SpazaTech.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SalesController : ControllerBase
    {
        private readonly SpazaDbContext _context;

        public SalesController(SpazaDbContext context)
        {
            _context = context;
        }

        // GET: api/Sales
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Sale>>> GetSales()
        {
            return await _context.Sales.Include(s => s.Product).ToListAsync();
        }

        // GET: api/Sales/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Sale>> GetSale(int id)
        {
            var sale = await _context.Sales
                .Include(s => s.Product)
                .FirstOrDefaultAsync(s => s.SaleID == id);

            if (sale == null)
            {
                return NotFound();
            }

            return sale;
        }

        // POST: api/Sales
        public sealed record SaleRequest(int ProductID, int Quantity);

        [HttpPost]
        [HttpPost("record")]

        public async Task<ActionResult<Sale>> PostSale(SaleRequest request)
        {
            if (request.Quantity < 1) return BadRequest("Quantity must be positive.");
            var sale = new Sale { ProductID = request.ProductID, Quantity = request.Quantity };
            var product = await _context.Products.FindAsync(sale.ProductID);
            if (product == null)
            {
                return BadRequest("Product not found.");
            }

            // Check if enough stock
            if (product.Quantity < sale.Quantity)
            {
                return BadRequest("Not enough stock available.");
            }

            // Update product quantity
            product.Quantity -= sale.Quantity;

            // Calculate total amount
            sale.TotalAmount = sale.Quantity * product.Price;

            _context.Sales.Add(sale);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetSale", new { id = sale.SaleID }, sale);
        }

        // GET: api/sales/dashboard
        [HttpGet("dashboard")]
        public async Task<ActionResult<object>> GetDashboardData()
        {
            var totalProducts = await _context.Products.CountAsync();
            var totalSales = await _context.Sales.CountAsync();
            var expiringSoon = await _context.Products
                .Where(p => p.ExpiryDate <= DateTime.Today.AddDays(3) && p.ExpiryDate >= DateTime.Today)
                .CountAsync();

            var demo = !_context.Database.IsRelational();
            return new { totalProducts, totalSales, expiringSoon, demo };
        }
    }
}