using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
namespace Pharmacy.models;
public class Drug
{
[Key]
[Required]
public int Id { get; set; }
[MaxLength(30)]
public string? DrugName { get; set; }
public double PRICE { get; set; }
[ForeignKey("DrugId")]
public ICollection<DRUGBARCODE> Barcodes { get; set; } = new List<DRUGBARCODE>();

}

