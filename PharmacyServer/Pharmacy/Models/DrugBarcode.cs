
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace Pharmacy.models;

public class DRUGBARCODE
{
[Required]
[Key]
public int Id { get; set; }
public int DrugId { get; set; }
[Required]
public Guid Barcode { get; set; }
public int Status { get; set; }
public Drug? Drug { get; set; }  
    
}