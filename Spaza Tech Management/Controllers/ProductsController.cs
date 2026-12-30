using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SpazaTech.Data;
using SpazaTech.Models;

namespace SpazaTech.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly SpazaDbContext _context;

        public ProductsController(SpazaDbContext context)
        {
            _context = context;
        }

        // GET: api/Products
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
        {
            return await _context.Products.ToListAsync();
        }

        // GET: api/Products/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Product>> GetProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound();
            }

            return product;
        }

        // PUT: api/Products/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProduct(int id, Product product)
        {
            if (id != product.ProductID)
            {
                return BadRequest();
            }

            // Check for duplicate product code (excluding current product)
            var duplicateExists = await _context.Products
                .AnyAsync(p => p.Code == product.Code && p.ProductID != id);

            if (duplicateExists)
            {
                return BadRequest("Product code already exists.");
            }

            _context.Entry(product).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProductExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Products
        [HttpPost]
        [HttpPost("add")]
        public async Task<ActionResult<Product>> PostProduct(Product product)
        {
            // Check for duplicate product code
            var duplicateExists = await _context.Products
                .AnyAsync(p => p.Code == product.Code);

            if (duplicateExists)
            {
                return BadRequest("Product code already exists.");
            }

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetProduct", new { id = product.ProductID }, product);
        }

        // DELETE: api/Products/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
            {
                return NotFound();
            }

            if (await _context.Sales.AnyAsync(s => s.ProductID == id))
                return Conflict("This product has recorded sales and cannot be removed.");

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // FILTERED QUERY: GET api/products/expiring-soon/3
        [HttpGet("expiring-soon/{days}")]
        public async Task<ActionResult<IEnumerable<Product>>> GetProductsExpiringSoon(int days = 3)
        {
            var targetDate = DateTime.Today.AddDays(days);
            var products = await _context.Products
                .Where(p => p.ExpiryDate >= DateTime.Today && p.ExpiryDate <= targetDate)
                .OrderBy(p => p.ExpiryDate)
                .ToListAsync();

            return products;
        }

        private bool ProductExists(int id)
        {
            return _context.Products.Any(e => e.ProductID == id);
        }
    }
}