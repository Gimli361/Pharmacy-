using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Pharmacy.models;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{


    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginModel model)
    {
        if (model.Username == "user1" && model.Password == "31221300")
        {
            return Ok(new { message = "Login başarılı" });
        }
        return Unauthorized(new { message = "Kullanıcı adı veya Şifre Yanlış" });
    }
    
        




}