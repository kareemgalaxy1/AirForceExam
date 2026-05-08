using Microsoft.AspNetCore.Mvc;

namespace AirForceExams.Web.Controllers.Dashboard.DashboardSuberAdmin
{
    public class DashboardController : Controller
    {
        public IActionResult Dashboard()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/Dashboard.cshtml");
        }

        public IActionResult Members()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/Members.cshtml");
        }

        public IActionResult Units()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/Units.cshtml");
        }

        public IActionResult Exams()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/Exams.cshtml");
        }

        public IActionResult QuestionBank()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/QuestionBank.cshtml");
        }

        public IActionResult Profile()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/Profile.cshtml");
        }

        public IActionResult TakeExam()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/TakeExam.cshtml");
        }

        public IActionResult ResultsAnalysis()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/ResultsAnalysis.cshtml");
        }

        public IActionResult Requests()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/Requests.cshtml");
        }

        public IActionResult Passwords()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/Passwords.cshtml");
        }

        public IActionResult Settings()
        {
            return View("~/Views/Dashboards/DashboardSuberAdmin/Pages/Settings.cshtml");
        }
    }
}
