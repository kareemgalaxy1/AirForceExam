using Microsoft.AspNetCore.Mvc;

namespace AirForceExams.Web.Controllers
{
    public class LoginController : Controller
    {
        public IActionResult Login()
        {
            return View("Login");
        }
    }
}
