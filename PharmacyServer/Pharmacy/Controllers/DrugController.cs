using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Pharmacy.models;

[ApiController]
[Route("api/[controller]")]
public class 
    DrugController : ControllerBase
{
    private readonly AppDbContext _context;

    public DrugController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("{barcode}")]
    public async Task<IActionResult> GetDrugByBarcode(string barcode)
    {
        if(!Guid.TryParse(barcode, out Guid barcodeGuid))
        return BadRequest(new { message = "Geçersiz barkod" });
        var drugBarcode = await _context.DRUGBARCODE
        .Include(b => b.Drug)
        .FirstOrDefaultAsync(b => b.Barcode == barcodeGuid);

        if (drugBarcode == null)
             return NotFound(new { message = "İlaç bulunamadı" });
        if (drugBarcode.Status == 0)
        {

            drugBarcode.Status = 1;
            await _context.SaveChangesAsync();

        }
        else if (drugBarcode.Status == 1)
        {

            return BadRequest(new { message = "İlaç Daha Önce Okutulmuş" });
        
        }
        var result = new
        {
            drugBarcode.Barcode,
            drugBarcode.Drug.Id,
            drugBarcode.Drug.DrugName,
            drugBarcode.Drug.PRICE,
            drugBarcode.Status
        };
    
        

        return Ok(result);
    }

    
    
}